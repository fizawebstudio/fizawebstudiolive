# fiza-web-studio

[![Open in Bolt](https://bolt.new/static/open-in-bolt.svg)](https://bolt.new/~/sb1-lk6jprrp)

## SEO and deployment

This is a single-page Vite/React site. Its navigation links to sections on the homepage; those section fragments and portfolio cards do not have separate page URLs. The sitemap therefore lists only the canonical homepage. The production build prerenders the homepage HTML for crawlers and hydrates it in the browser. Vercel preview builds receive a `noindex, nofollow` directive.

```sh
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

After deploying to production, submit `https://fizawebstudio.vercel.app/sitemap.xml` in Google Search Console. To verify the URL-prefix property, add `https://fizawebstudio.vercel.app/` in Search Console, copy the verification meta-tag value it provides, add that real token to `index.html`, then build and deploy again. No verification token is committed to this project.

## AI website assistant

The floating assistant uses the official Google GenAI SDK with a stateless Interactions API request and a searchable knowledge file generated from `src/data.ts` during each production build. Gemini 2.5 Flash was deprecated on December 1, 2026; Google now automatically routes that model ID to Gemini 3.5 Flash-Lite, so the assistant uses the supported `gemini-3.5-flash-lite` model directly. It uses Gmail SMTP only when a visitor asks something the assistant cannot confidently answer from published site information.

Add these server-side environment variables in **Vercel → Project Settings → Environment Variables**:

```text
GEMINI_API_KEY
GMAIL_USER
GMAIL_APP_PASSWORD
ADMIN_EMAIL
```

Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/apikey). Set it as `GEMINI_API_KEY`, then add your Gmail account, a Gmail App Password, and the inbox that should receive escalations. Do not use a `VITE_` prefix. The existing contact form also uses `GMAIL_USER` and `GMAIL_APP_PASSWORD`; `ADMIN_EMAIL` is its fallback recipient, so `LEADS_TO_EMAIL` is not required.

Add the variables to the Production environment (and Preview/Development if those deployments need the assistant), then redeploy. The build regenerates the knowledge base automatically. For local API development, set the same values in an untracked `.env.local` file and run `npm run dev:api`. Run the chatbot API and email-flow tests with `npm run test:chat`.
