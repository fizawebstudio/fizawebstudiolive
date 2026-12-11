import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createChatHandler, createEscalationSender } from '../api/chat.js';

function makeResponse() {
  return {
    statusCode: 200,
    headers: {},
    body: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    setHeader(name, value) {
      this.headers[name] = value;
    },
    json(value) {
      this.body = value;
      return this;
    },
    end() {
      return this;
    },
  };
}

async function call(handler, body, { origin = 'https://fizawebstudio.vercel.app', ip = '203.0.113.8', method = 'POST' } = {}) {
  const req = {
    method,
    headers: {
      host: 'fizawebstudio.vercel.app',
      origin,
      'x-forwarded-proto': 'https',
      'x-forwarded-for': ip,
      'content-length': String(Buffer.byteLength(JSON.stringify(body || {}))),
    },
    body,
    socket: { remoteAddress: ip },
  };
  const res = makeResponse();
  await handler(req, res);
  return res;
}

function modelReturning(result, onCall = () => {}) {
  return {
    interactions: {
      async create(options) {
        onCall(options);
        return { output_text: JSON.stringify(result) };
      },
    },
  };
}

function setTestApiKey(testContext) {
  const oldKey = process.env.GEMINI_API_KEY;
  process.env.GEMINI_API_KEY = 'test-key';
  testContext.after(() => {
    if (oldKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = oldKey;
  });
}

test('rejects invalid origin and malformed messages before calling Gemini', async (testContext) => {
  setTestApiKey(testContext);
  let modelCalls = 0;
  const handler = createChatHandler({
    createClient: () => modelReturning({}, () => { modelCalls += 1; }),
  });

  const originResponse = await call(handler, { messages: [{ role: 'user', content: 'Hello' }] }, {
    origin: 'https://attacker.example',
  });
  const messageResponse = await call(handler, { messages: [] });

  assert.equal(originResponse.statusCode, 403);
  assert.equal(messageResponse.statusCode, 400);
  assert.equal(modelCalls, 0);
});

test('reports missing Gemini configuration without calling the model', async (testContext) => {
  const oldKey = process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_API_KEY;
  testContext.after(() => {
    if (oldKey !== undefined) process.env.GEMINI_API_KEY = oldKey;
  });
  const handler = createChatHandler({
    createClient: () => { throw new Error('Should not create a client'); },
  });
  const response = await call(handler, {
    messages: [{ role: 'user', content: 'What services are available?' }],
  });

  assert.equal(response.statusCode, 503);
  assert.match(response.body.error, /temporarily unavailable/);
});

test('uses Gemini Interactions and returns only verified internal links', async (testContext) => {
  setTestApiKey(testContext);
  let callOptions;
  const handler = createChatHandler({
    createClient: () => modelReturning({
      answer: 'Shopify stores are one of the listed services.',
      links: [
        { label: 'Shopify', url: '/services/shopify-development/' },
        { label: 'External', url: 'https://attacker.example' },
      ],
      needsEscalation: false,
      reason: '',
    }, (options) => { callOptions = options; }),
  });

  const response = await call(handler, {
    messages: [{ role: 'user', content: 'Do you build Shopify stores?' }],
    pageUrl: 'https://fizawebstudio.vercel.app/services/shopify-development/?private=1',
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.links.length, 1);
  assert.equal(response.body.links[0].url, '/services/shopify-development/');
  assert.equal(callOptions.model, 'gemini-3.5-flash-lite');
  assert.equal(callOptions.store, false);
  assert.equal(callOptions.generation_config.max_output_tokens, 700);
  assert.equal(callOptions.response_format.mime_type, 'application/json');
  assert.match(callOptions.input, /Shopify Development/);
});

test('handles Gemini quota and unavailable-model errors without exposing provider details', async (testContext) => {
  setTestApiKey(testContext);
  for (const [status, expectedMessage] of [[429, /busy right now/], [404, /temporarily unavailable/]]) {
    const handler = createChatHandler({
      createClient: () => ({
        interactions: {
          async create() {
            const error = new Error('Sensitive provider response');
            error.status = status;
            throw error;
          },
        },
      }),
    });

    const response = await call(handler, {
      messages: [{ role: 'user', content: 'What services are available?' }],
    }, { ip: `203.0.113.${status === 429 ? '9' : '10'}` });

    assert.equal(response.statusCode, 503);
    assert.match(response.body.error, expectedMessage);
    assert.doesNotMatch(response.body.error, /Sensitive provider response/);
  }
});

test('emails an escalation once and flags it only after successful delivery', async (testContext) => {
  setTestApiKey(testContext);
  let alertCount = 0;
  let alertPayload;
  const handler = createChatHandler({
    createClient: () => modelReturning({
      answer: 'I can’t confirm that from the website information.',
      links: [{ label: 'Contact Fiza', url: '/contact/' }],
      needsEscalation: true,
      reason: 'The site does not state this policy.',
    }),
    sendAlert: async (alert) => {
      alertCount += 1;
      alertPayload = alert;
    },
  });
  const body = {
    messages: [
      { role: 'user', content: 'Can you guarantee a Google ranking in 7 days?' },
    ],
    pageUrl: 'https://fizawebstudio.vercel.app/pricing/?utm_source=private',
  };

  const first = await call(handler, body);
  const duplicate = await call(handler, body);

  assert.equal(first.statusCode, 200);
  assert.equal(first.body.escalationStatus, 'sent');
  assert.match(first.body.answer, /flagged your question/);
  assert.equal(duplicate.body.escalationStatus, 'sent');
  assert.equal(alertCount, 1);
  assert.equal(alertPayload.pageUrl, 'https://fizawebstudio.vercel.app/pricing/');
  assert.equal(alertPayload.question, body.messages[0].content);
  assert.equal(alertPayload.context.length, 1);
});

test('does not claim an escalation when email delivery fails', async (testContext) => {
  setTestApiKey(testContext);
  const handler = createChatHandler({
    createClient: () => modelReturning({
      answer: 'I don’t have verified information about that.',
      links: [],
      needsEscalation: true,
      reason: 'No matching published details.',
    }),
    sendAlert: async () => { throw new Error('SMTP failure'); },
  });

  const response = await call(handler, {
    messages: [{ role: 'user', content: 'What is your cancellation policy?' }],
  });

  assert.equal(response.body.escalationStatus, 'failed');
  assert.match(response.body.answer, /couldn’t forward your question/);
  assert.doesNotMatch(response.body.answer, /flagged this question/);
});

test('limits repeated requests from the same client', async (testContext) => {
  setTestApiKey(testContext);
  const handler = createChatHandler({
    createClient: () => modelReturning({
      answer: 'Please visit the Contact page.',
      links: [{ label: 'Contact', url: '/contact/' }],
      needsEscalation: false,
      reason: '',
    }),
  });
  const body = { messages: [{ role: 'user', content: 'Who is Fiza Asif?' }] };
  for (let index = 0; index < 12; index += 1) {
    assert.equal((await call(handler, body)).statusCode, 200);
  }
  assert.equal((await call(handler, body)).statusCode, 429);
});

test('sends an escaped and complete admin email using the configured Gmail credentials', async () => {
  let mailOptions;
  let transportOptions;
  const send = createEscalationSender({
    env: {
      GMAIL_USER: 'fizawebstudio@gmail.com',
      GMAIL_APP_PASSWORD: 'app password',
      ADMIN_EMAIL: 'admin@example.com',
    },
    createTransport(options) {
      transportOptions = options;
      return { async sendMail(mail) { mailOptions = mail; } };
    },
  });

  await send({
    question: '<script>alert(1)</script>',
    context: [{ role: 'user', content: 'Please review <my request>' }],
    pageUrl: 'https://fizawebstudio.vercel.app/contact/',
    reason: 'The answer is not published.',
    submittedAt: '2026-12-11T00:00:00.000Z',
  });

  assert.equal(transportOptions.auth.user, 'fizawebstudio@gmail.com');
  assert.equal(transportOptions.auth.pass, 'apppassword');
  assert.equal(mailOptions.to, 'admin@example.com');
  assert.match(mailOptions.text, /Visitor question: <script>alert\(1\)<\/script>/);
  assert.match(mailOptions.html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(mailOptions.html, /<script>alert/);
});
