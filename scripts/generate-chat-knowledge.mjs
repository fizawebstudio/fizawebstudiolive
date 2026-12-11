import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';

const root = process.cwd();
const dataPath = path.join(root, 'src', 'data.ts');
const temporaryModulePath = path.join(os.tmpdir(), `fiza-chat-data-${randomUUID()}.mjs`);

try {
  const source = await readFile(dataPath, 'utf8');
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
    reportDiagnostics: true,
  });
  const errors = (compiled.diagnostics || []).filter((diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error);
  if (errors.length) {
    throw new Error(errors.map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n')).join('\n'));
  }

  await writeFile(temporaryModulePath, compiled.outputText, 'utf8');
  const data = await import(pathToFileURL(temporaryModulePath).href);
  const knowledge = [];
  const add = (title, content, url, type) => knowledge.push({ title, content, url, type });

  add(
    'About Fiza Web Studio',
    [
      'Fiza Asif is a freelance web developer in Pakistan. Fiza Web Studio creates modern, responsive websites for businesses, professionals and online brands.',
      'Core expertise includes WordPress, Shopify, Wix and eCommerce development, website redesign, landing pages, SEO, website maintenance and performance optimization.',
      'The approach focuses on user-friendly websites, responsive layouts, clear content structure and search-friendly implementation. Projects are planned around the client’s goals, audience and content.',
      'The About page describes custom thinking, speed-conscious implementation, practical SEO foundations, clear communication, considered layouts, reliable delivery, and ongoing maintenance and improvements.',
      'Website: https://fizawebstudio.vercel.app/about/',
    ].join('\n'),
    '/about/',
    'about',
  );
  add(
    'Technologies shown on the website',
    'The website lists these technologies in its tech stack marquee: Shopify, WooCommerce, WordPress, Elementor, Vue.js, Laravel, PHP, React, JavaScript, TypeScript, Tailwind CSS, Bootstrap, Figma, Supabase, MySQL and GitHub.',
    '/about/',
    'technology',
  );

  for (const service of data.services || []) {
    add(
      service.title,
      [
        service.description,
        `Services and deliverables: ${service.features.join('; ')}.`,
        'Pricing is discussed according to project scope; no fixed numeric price is published.',
      ].join('\n'),
      `/services/${data.getServiceSlug(service.title)}/`,
      'service',
    );
  }

  const packages = [
    {
      name: 'Starter Website',
      description: 'A polished online home for a new business or personal brand.',
      features: ['Custom-designed website', 'Responsive mobile-friendly layout', 'Core pages and contact form', 'Essential on-page SEO setup', 'Pre-launch functionality checks'],
    },
    {
      name: 'Business Website',
      description: 'A complete, professional website built to support your business.',
      features: ['Tailored multi-page website', 'Brand-aligned layouts and styling', 'Responsive design across devices', 'Contact forms and key integrations', 'On-page SEO foundations'],
    },
    {
      name: 'eCommerce Website',
      description: 'A customer-friendly online store with the essentials to get selling.',
      features: ['Store setup with Shopify or WooCommerce', 'Product and category page structure', 'Shopping cart and checkout setup', 'Responsive storefront design', 'Essential store SEO setup'],
    },
  ];

  for (const item of packages) {
    add(
      `${item.name} package`,
      [
        item.description,
        `Included features: ${item.features.join('; ')}.`,
        'The pricing section says “Starting from — Let’s Discuss Your Requirements”; it does not display a fixed amount.',
        'Request a tailored quote at https://fizawebstudio.vercel.app/contact/.',
      ].join('\n'),
      '/pricing/',
      'pricing',
    );
  }
  add(
    'Custom project pricing',
    'Custom Project is available for tailored website requirements. The site does not publish a fixed amount; it says “Let’s Discuss Your Requirements.” Ask for a quote at https://fizawebstudio.vercel.app/contact/.',
    '/pricing/',
    'pricing',
  );

  for (const faq of data.faqs || []) {
    add(faq.question, faq.answer, '/contact/', 'faq');
  }

  for (const project of data.projects || []) {
    add(
      project.title,
      [
        `Portfolio project: ${project.title}.`,
        `Categories: ${project.categories.join(', ')}.`,
        `Technologies and focus: ${project.tags.join(', ')}.`,
        `Description: ${project.description}`,
        `Year shown on the portfolio: ${project.year}.`,
        'The website does not state project performance results or client testimonials for this work.',
      ].join('\n'),
      '/projects/',
      'project',
    );
  }

  for (const post of data.blogPosts || []) {
    const article = [
      `Category: ${post.category}.`,
      `Published: ${post.published}.`,
      `Summary: ${post.excerpt}`,
      `Article introduction: ${post.introduction}`,
      ...(post.sections || []).flatMap((section) => [
        section.heading,
        ...section.paragraphs,
      ]),
    ].join('\n');
    add(post.title, article, `/blog/${post.slug}/`, 'blog');
  }

  add(
    'Contact Fiza Web Studio',
    [
      'Contact page: https://fizawebstudio.vercel.app/contact/. Visitors can describe their website or project requirements using the existing contact form.',
      'Email: fizawebstudio@gmail.com.',
      'Phone and WhatsApp: +92 312 7195206 (WhatsApp link uses country code 92 and number 3127195206).',
      'A 15-minute call can be booked at https://cal.com/fiza-web-studio-ta8hts/15min.',
      'The chatbot can help visitors understand services and request a quote, but it does not submit the website contact form on their behalf.',
    ].join('\n'),
    '/contact/',
    'contact',
  );

  const outputDirectory = path.join(root, 'server');
  await mkdir(outputDirectory, { recursive: true });
  const outputPath = path.join(outputDirectory, 'chat-knowledge.generated.js');
  await writeFile(outputPath, `export const KNOWLEDGE = ${JSON.stringify(knowledge, null, 2)};\n`, 'utf8');
  console.log(`Generated chatbot knowledge from ${data.services.length} services, ${data.blogPosts.length} published blogs, FAQs and portfolio data.`);
} finally {
  await rm(temporaryModulePath, { force: true });
}
