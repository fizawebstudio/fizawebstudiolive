import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { createElement, StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const root = process.cwd();
const outputDirectory = resolve(root, 'dist');
const outputPath = resolve(outputDirectory, 'index.html');
const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const [{ default: App }, { blogPosts, faqs, getServiceSeoMetadata, getServiceSlug, services }] = await Promise.all([
    vite.ssrLoadModule('/src/App.tsx'),
    vite.ssrLoadModule('/src/data.ts'),
  ]);
  const baseHtml = await readFile(outputPath, 'utf8');
  const rootElement = '<div id="root"></div>';

  if (!baseHtml.includes(rootElement)) {
    throw new Error(`Could not find the empty application root in ${outputPath}`);
  }

  const renderPage = async ({ path, title, description }, includeStructuredData = false) => {
    const markup = renderToString(
      createElement(StrictMode, null, createElement(App, { initialPath: path }))
    );
    const canonicalUrl = `https://fizawebstudio.vercel.app${path === '/' ? '/' : `${path}/`}`;
    const escapeHtml = (value) => value
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    let html = baseHtml.replace(rootElement, `<div id="root">${markup}</div>`);
      if (path !== '/') {
        html = html.replace(
          /<link rel="preload" as="image" href="\/image\.webp" fetchpriority="high" \/>/,
          ''
        );
      }
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);
    html = html.replace(
      /<meta name="description" content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeHtml(description)}" />`
    );
    html = html.replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    );
    html = html.replace(
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapeHtml(title)}" />`
    );
    html = html.replace(
      /<meta property="og:description" content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapeHtml(description)}" />`
    );
    html = html.replace(
      /<meta property="og:url" content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    );
    html = html.replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${escapeHtml(title)}" />`
    );
    html = html.replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${escapeHtml(description)}" />`
    );

    if (includeStructuredData) {
      const structuredData = {
        '@context': 'https://schema.org',
        '@graph': [],
      };

      if (path === '/') {
        structuredData['@graph'].push(
          {
            '@type': 'FAQPage',
            '@id': `${canonicalUrl}#faq`,
            url: `${canonicalUrl}#faq`,
            isPartOf: { '@id': `${canonicalUrl}#webpage` },
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
          {
            '@type': 'ItemList',
            '@id': `${canonicalUrl}#services`,
            name: 'Web development services',
            url: `${canonicalUrl}#services`,
            itemListElement: services.map((service, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'Service',
                '@id': `${canonicalUrl}#service-${service.id}`,
                name: service.title,
                serviceType: service.title,
                description: service.description,
                provider: { '@id': `${canonicalUrl}#person` },
              },
            })),
          }
        );
      }
      if (path.startsWith('/services/')) {
        const service = services.find((item) => getServiceSlug(item.title) === path.slice('/services/'.length));
        if (service) {
          structuredData['@graph'].push({
            '@type': 'Service',
            '@id': `${canonicalUrl}#service`,
            name: service.title,
            serviceType: service.title,
            description: service.description,
            url: canonicalUrl,
            provider: {
              '@type': 'Person',
              '@id': 'https://fizawebstudio.vercel.app/#person',
              name: 'Fiza Asif',
            },
            areaServed: 'Worldwide',
          });
          structuredData['@graph'].push({
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://fizawebstudio.vercel.app/' },
              { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://fizawebstudio.vercel.app/services/' },
              { '@type': 'ListItem', position: 3, name: service.title, item: canonicalUrl },
            ],
          });
          structuredData['@graph'].push({
            '@type': 'FAQPage',
            '@id': `${canonicalUrl}#faq`,
            mainEntity: [
              {
                '@type': 'Question',
                name: `What is included in ${service.title}?`,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: service.features.join(', ') + '.',
                },
              },
              {
                '@type': 'Question',
                name: `Can ${service.title} be tailored to my business?`,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: `Yes. The scope, content, features and implementation are planned around your goals and requirements.`,
                },
              },
              {
                '@type': 'Question',
                name: `How do I request ${service.title}?`,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: `Use the contact form or WhatsApp to share your project goals, timeline and required deliverables.`,
                },
              },
            ],
          });
        }
      }
      if (path.startsWith('/blog/') && path !== '/blog') {
        const post = blogPosts.find((item) => `/blog/${item.slug}` === path);
        if (post) {
          structuredData['@graph'].push({
            '@type': 'Article',
            '@id': `${canonicalUrl}#article`,
            headline: post.title,
            description: post.excerpt,
            image: `https://fizawebstudio.vercel.app${post.image}`,
            datePublished: '2026-12-10',
            author: {
              '@type': 'Person',
              '@id': 'https://fizawebstudio.vercel.app/#person',
              name: 'Fiza Asif',
            },
            publisher: { '@id': 'https://fizawebstudio.vercel.app/#website' },
            mainEntityOfPage: canonicalUrl,
          });
          structuredData['@graph'].push({
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://fizawebstudio.vercel.app/' },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://fizawebstudio.vercel.app/blog/' },
              { '@type': 'ListItem', position: 3, name: post.title, item: canonicalUrl },
            ],
          });
        }
      }
      if (['/about', '/pricing', '/projects', '/contact'].includes(path)) {
        const names = {
          '/about': 'About',
          '/pricing': 'Pricing',
          '/projects': 'Projects',
          '/contact': 'Contact',
        };
        structuredData['@graph'].push({
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://fizawebstudio.vercel.app/' },
            { '@type': 'ListItem', position: 2, name: names[path], item: canonicalUrl },
          ],
        });
      }
      const structuredDataJson = JSON.stringify(structuredData).replace(/</g, '\\u003c');
      const structuredDataScript = `<script id="content-structured-data" type="application/ld+json">${structuredDataJson}</script>`;
      html = html.replace('</head>', `${structuredDataScript}</head>`);
    }

    if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') {
      html = html.replace(
        '<meta name="robots" content="index, follow" />',
        '<meta name="robots" content="noindex, nofollow" />'
      );
    }

    const pageOutput = path === '/'
      ? outputPath
      : resolve(outputDirectory, path.slice(1), 'index.html');
    await mkdir(dirname(pageOutput), { recursive: true });
    await writeFile(pageOutput, html);
  };

  const pages = [
    {
      path: '/',
      title: 'Freelance Web Developer in Pakistan | Fiza Web Studio',
      description: 'Hire Fiza Asif, a freelance web developer in Pakistan, for WordPress, Shopify, WooCommerce, Wix and custom website development.',
    },
    {
      path: '/services',
      title: 'Website Development Services | Fiza Web Studio',
      description: 'Explore website development, WordPress, Shopify, redesign and eCommerce services.',
    },
    ...services.map((service) => {
      const seo = getServiceSeoMetadata(service.title, service.description);
      return {
        path: `/services/${getServiceSlug(service.title)}`,
        title: seo.title,
        description: seo.description,
      };
    }),
    {
      path: '/blog',
      title: 'Website Tips & Articles | Fiza Web Studio',
      description: 'Practical advice on website planning, performance, eCommerce and SEO.',
    },
    {
      path: '/about',
      title: 'About Fiza Web Studio | Freelance Web Developer',
      description: 'Learn about Fiza Asif, web development expertise and the process behind each project.',
    },
    {
      path: '/pricing',
      title: 'Website Pricing & Packages | Fiza Web Studio',
      description: 'Explore starting website packages and discuss a tailored project quote.',
    },
    {
      path: '/projects',
      title: 'Website Portfolio | Fiza Web Studio',
      description: 'View recent WordPress, Shopify and business website projects.',
    },
    {
      path: '/contact',
      title: 'Contact Fiza Web Studio',
      description: 'Start a website, redesign, Shopify or eCommerce project with Fiza Web Studio.',
    },
    ...blogPosts.map((post) => ({
      path: `/blog/${post.slug}`,
      title: `${post.title} | Fiza Web Studio`,
      description: post.excerpt,
    })),
  ];

  for (const page of pages) {
    await renderPage(
      page,
      page.path === '/' ||
      page.path === '/services' ||
      page.path.startsWith('/services/') ||
      page.path === '/blog' ||
      page.path.startsWith('/blog/') ||
      ['/about', '/pricing', '/projects', '/contact'].includes(page.path)
    );
  }

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map(({ path }) => `  <url><loc>https://fizawebstudio.vercel.app${path === '/' ? '/' : `${path}/`}</loc></url>`),
    '</urlset>',
  ].join('\n');
  await writeFile(resolve(outputDirectory, 'sitemap.xml'), sitemap);
} finally {
  await vite.close();
}
