export const services = [
  {
    id: 1,
    icon: 'Code2',
    title: 'Web Development',
    description: 'Build modern, responsive websites for businesses and professionals with clean layouts, user-friendly navigation and reliable functionality tailored to your specific goals.',
    features: ['Custom Website Development','User-Friendly Navigation', 'Responsive Improvements', 'Content Restructuring', 'Modern Web Technologies'],
    price: 'Starting at custom quote',
    image: '/services/Web-Development.webp',
  },
  {
    id: 2,
    icon: 'PanelsTopLeft',
    title: 'WordPress Development',
    description: 'Professional WordPress websites for businesses, corporate companies and personal brands, built with responsive layouts, clear structure and easy content management.',
    features: ['Business & Corporate Websites','Blog Setup', 'Responsive WordPress Design', 'Elementor, Divi & Avada', 'SEO & Performance Optimization'],
    price: 'Starting at custom quote',
    image: '/services/wordpress.webp',
  },
  {
    id: 3,
    icon: 'RefreshCw',
    title: 'Website Redesign',
    description: 'Transform outdated websites into modern, professional digital experiences with improved layouts, refreshed visuals and responsive designs that make your business stand out.',
    features: ['Modern UI & Layout Improvements', 'Responsive Improvements', 'Content Restructuring', 'SEO-Friendly Structure','Improved User Experience'],
    price: 'Starting at custom quote',
    image: '/services/redesign.webp',
  },
  {
    id: 4,
    icon: 'LayoutTemplate',
    title: 'Landing Page Development',
    description: 'High-converting landing pages designed to showcase your offer, highlight key benefits and encourage visitors to take action through clear content and strategic layouts.',
    features: ['Business Landing Pages', 'Lead Generation', 'Conversion-Focused Layout', 'Mobile Responsive Design'],
    price: 'Starting at custom quote',
    image: '/services/landing.webp',
  },
   {
    id: 5,
    icon: 'Code2',
    title: 'Custom Website Development',
    description: 'Develop tailored websites for businesses and professionals with modern designs, responsive layouts and functional features that support your goals and online presence.',
    features: ['Custom Website Solutions', 'Responsive Website Development', 'Business Website Design', 'Custom Feature Implementation'],
    price: 'Starting at custom quote',
    image: '/services/marketing-agency-western-sydney.webp',
  },
  {
    id: 6,
    icon: 'ShoppingBag',
    title: 'Shopify Development',
    description: 'Professional Shopify stores with responsive storefronts, organized product layouts and a smooth shopping experience for growing online businesses worldwide.',
    features: ['Shopify Store Setup', 'Product & Collection Pages', 'Theme Customization', 'Mobile-Friendly Store Design'],
    price: 'Starting at custom quote',
    image: '/services/shopify.webp',
  },
  {
    id: 7,
    icon: 'Store',
    title: 'eCommerce Development',
    description: 'Scalable WooCommerce stores with organized product layouts, easy navigation and a seamless shopping experience for online customers.',
    features: ['WooCommerce Development', 'Product & Category Setup', 'Product Variations Setup' ,'Shopping Cart & Checkout', 'Responsive Store Design'],
    price: 'Starting at custom quote',
    image: '/services/eCommerce-Development.webp',
  },
  {
    id: 8,
    icon: 'Monitor',
    title: 'Wix Development',
    description: 'Build professional Wix websites for small businesses, professionals and personal brands with flexible layouts, engaging visuals and easy-to-manage content.',
    features: ['Wix Business Websites', 'Custom Wix Page Design', 'Responsive Website Layouts', 'Wix Content & Section Updates'],
    price: 'Starting at custom quote',
    image: '/services/wix.webp',
  },
  {
    id: 9,
    icon: 'FileCode',
    title: 'PSD to WordPress',
    description: 'Convert PSD designs into responsive, functional web pages while maintaining the original design direction, visual consistency and layout details.',
    features: ['PSD to WordPress Conversion', 'Pixel-Accurate Design', 'Responsive Page Development', 'Design & Typography Matching','Cross-Browser Compatibility'],
    price: 'Starting at custom quote',
    image: '/services/design-in-photoshop.webp',
  },
  {
    id: 10,
    icon: 'Wrench',
    title: 'Website Maintenance & Bug Fixes',
    description: 'Keep your website running smoothly with regular updates, troubleshooting and technical fixes to resolve common issues and maintain reliable website functionality.',
    features: ['WordPress Updates & Maintenance', 'Plugin & Theme Conflict Fixes', 'Layout Errors & Bug Fixes', 'Website Backup & Recovery Support', 'Website Functionality Testing'],
    price: 'Starting at custom quote',
    image: '/services/critical-error.webp',
  },
  {
    id: 11,
    icon: 'Search',
    title: 'Website SEO & Speed Optimization',
    description: 'Improve your website’s SEO structure, image loading, technical setup and overall speed for a smoother browsing experience.',
    features: ['Website Speed Optimization','On-Page SEO Improvements', 'Technical SEO Setup', 'Image & Asset Optimization', 'Mobile Performance Improvements'],
    price: 'Starting at custom quote',
    image: '/services/seo.webp',
  },
  {
    id: 12,
    icon: 'ArrowRightLeft',
    title: 'Website Migration',
    description: 'Move your website to a new hosting provider, domain or platform with careful file and database transfers, configuration checks and functionality testing procedures.',
    features: ['Website & Hosting Migration', 'WordPress Site Transfers', 'Domain & URL Configuration', 'Post-Migration Testing', 'Website Backup Transfer'],
    price: 'Starting at custom quote',
    image: '/services/migrate.webp',
  },
  {
    id: 14,
    icon: 'BookOpen',
    title: 'Blogger Website Development',
    description: 'Design and customize Blogger websites with attractive templates, structured blog layouts and easy navigation to publish content and engage readers effectively.',
    features: ['Blogger theme Customization', 'Mobile-Friendly Templates','Post & Category Setup', 'Navigation & Content Setup'],
    price: 'Starting at custom quote',
    image: '/services/blog.webp',
  },
  {
    id: 15,
    icon: 'PencilLine',
    title: 'SEO Content Writing',
    description: 'Professional, SEO-optimized content with relevant keywords, clear structure and engaging copy to improve readability, strengthen search visibility and connect with your target audience.',
    features: ['SEO Blog Article Writing', 'Keyword Research & Placement','Website Content Optimization', 'Meta Titles & Descriptions'],
    price: 'Starting at custom quote',
    image: '/services/content.webp',
  },
  {
    id: 16,
    icon: 'FileDown',
    title: 'Digital Products',
    description: 'Create and set up digital product experiences that make it easy to showcase, sell and deliver downloadable resources through a professional online storefront.',
    features: ['eBook & Digital Download Stores', 'Social Media Templates & Digital Planners', 'Digital Product Page Setup', 'Online Payment & Delivery Setup'],
    price: 'Starting at custom quote',
    image: '/services/ebook.webp',
  },
  
];

export const featuredServices = services.slice(0, 6);

export function getServiceSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function getServiceSeoMetadata(title: string, description: string) {
  const keywordMap: Record<string, { primary: string; secondary: string }> = {
    'Web Development': { primary: 'Custom Website Development', secondary: 'Responsive web development services' },
    'WordPress Development': { primary: 'WordPress Developer in Pakistan', secondary: 'Custom WordPress website development' },
    'Website Redesign': { primary: 'Website Redesign Services', secondary: 'Responsive website redesign' },
    'Landing Page Development': { primary: 'Landing Page Development', secondary: 'Lead generation landing pages' },
    'Custom Website Development': { primary: 'Custom Website Development', secondary: 'Tailored business websites' },
    'Shopify Development': { primary: 'Shopify Developer in Pakistan', secondary: 'Shopify store development' },
    'eCommerce Development': { primary: 'eCommerce Website Development', secondary: 'WooCommerce development' },
    'Wix Development': { primary: 'Wix Website Developer', secondary: 'Responsive Wix websites' },
    'PSD to WordPress': { primary: 'PSD to WordPress Conversion', secondary: 'Responsive WordPress implementation' },
    'Website Maintenance & Bug Fixes': { primary: 'WordPress Website Maintenance', secondary: 'Website bug fixes and support' },
    'Website SEO & Speed Optimization': { primary: 'Website SEO and Speed Optimization', secondary: 'Core Web Vitals and on-page SEO' },
    'Website Migration': { primary: 'Website Migration Services', secondary: 'Hosting and platform migration' },
  };

  const keywords = keywordMap[title] ?? { primary: title, secondary: 'Professional web development services' };
  return {
    title: `${keywords.primary} | Fiza Web Studio`,
    description: `${description.slice(0, 145).trim().replace(/\s+$/, '')} | Pakistan and worldwide.`,
  };
}

export const blogPosts = [
  {
    slug: 'choosing-the-right-website-platform',
    category: 'Website Planning',
    title: 'How to Choose the Right Website Platform for Your Business',
    excerpt: 'Compare WordPress, Shopify and Wix by looking at your goals, content and the way you plan to manage your site.',
    image: '/services/Web-Development.webp',
    readTime: '6 min read',
    published: 'Dec 10, 2026',
    introduction: 'The best website platform is the one that fits the way your business works. Before comparing features, get clear on what the website needs to do, who will update it and what you may need as the business grows.',
    sections: [
      {
        heading: 'Start with the job your website needs to do',
        paragraphs: [
          'A service business may need clear service pages, enquiry forms and room for helpful articles. An online store needs product management, checkout and payment options. Write down the essential tasks before choosing a platform.',
          'Separate must-have features from nice-to-have ideas. This keeps the platform decision grounded in your actual goals instead of a long feature checklist.',
        ],
      },
      {
        heading: 'Match the platform to your content',
        paragraphs: [
          'WordPress is a flexible choice for content-led websites and businesses that want control over page structure. Shopify is purpose-built for selling products online and gives store owners dedicated commerce tools. Wix can suit smaller sites where a visual editor and straightforward updates are priorities.',
          'Each platform can support different kinds of websites, but the effort and ongoing tools differ. Consider who will maintain the site and what support they need.',
        ],
      },
      {
        heading: 'Think about the next few years',
        paragraphs: [
          'Consider likely changes: more products, new service areas, additional editors, or integrations with other tools. Check whether the platform can support those needs without making everyday updates difficult.',
          'A good choice balances current needs, ownership, budget and future flexibility. If the options still feel close, map one typical update on each platform before deciding.',
        ],
      },
    ],
  },
  {
    slug: 'website-speed-and-seo-basics',
    category: 'SEO & Performance',
    title: 'A Practical Website Speed and SEO Checklist',
    excerpt: 'A practical starting checklist for faster pages, clearer content and a better experience on mobile.',
    image: '/services/seo.webp',
    readTime: '5 min read',
    published: 'Dec 8, 2026',
    introduction: 'A useful website should be easy to load, understand and navigate. Speed and search optimization work best when they support real visitors rather than chasing a score in isolation.',
    sections: [
      {
        heading: 'Make pages easier to load',
        paragraphs: [
          'Resize and compress images before uploading them, remove assets that are no longer used and avoid adding plugins or scripts without a clear purpose. Test important pages on a phone and a slower connection.',
          'Page performance can vary by device, content and hosting. Review the pages people use most and prioritize improvements that make those visits feel smoother.',
        ],
      },
      {
        heading: 'Give every page a clear purpose',
        paragraphs: [
          'Use a descriptive page title, one clear main heading and useful subheadings. Write page copy for the questions your customers actually ask, then make the next step easy to find.',
          'Link related pages together where it helps visitors continue their journey. Descriptive links are more useful than repeating generic labels.',
        ],
      },
      {
        heading: 'Check the mobile experience',
        paragraphs: [
          'Confirm that text is readable, buttons are easy to tap and forms are simple to complete on smaller screens. Also check that images fit their containers and no content causes horizontal scrolling.',
          'These basics help visitors and provide a stronger foundation for ongoing SEO work. Search visibility still depends on many factors, so avoid treating any single change as a ranking guarantee.',
        ],
      },
    ],
  },
  {
    slug: 'launching-a-small-online-store',
    category: 'eCommerce',
    title: 'What to Prepare Before Launching a Small Online Store',
    excerpt: 'Get products, shipping, payments and store content organized before opening your online shop.',
    image: '/services/eCommerce-Development.webp',
    readTime: '5 min read',
    published: 'Dec 5, 2026',
    introduction: 'Launching an online store involves more than adding products. A little preparation around catalog details, delivery and customer support can make the shopping experience clearer from day one.',
    sections: [
      {
        heading: 'Prepare product information',
        paragraphs: [
          'Gather product names, descriptions, prices, variations and clear images. Consistent details help shoppers compare products and make it easier for you to maintain the catalog.',
          'For products with options, define how sizes, colors or other variations should be presented before adding them to the store.',
        ],
      },
      {
        heading: 'Decide on payments and delivery',
        paragraphs: [
          'Choose payment methods that are available to your business and customers. Set delivery areas, rates and realistic processing times, and make those details easy to find before checkout.',
          'If you sell digital products, confirm how files are delivered and what customers should do if they need help accessing a purchase.',
        ],
      },
      {
        heading: 'Test the complete customer journey',
        paragraphs: [
          'Review the store on desktop and mobile, then test product selection, cart updates, checkout and confirmation messages. Check that policies and contact details are visible and easy to understand.',
          'A launch checklist helps catch confusing steps before customers encounter them. Keep improving the store as you learn what shoppers need.',
        ],
      },
    ],
  },
];

export type ProjectCategory =
  | 'Web Development'
  | 'WordPress'
  | 'Website Redesign'
  | 'Custom Website'
  | 'E-Commerce'
  | 'Shopify'
  | 'Wix'
  | 'Landing Page';

export interface Project {
  id: number;
  title: string;
  categories: ProjectCategory[]; // 2-3 categories
  tags: string[];                // tech / skills
  year: string;
  image: string;
  description: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Fydexa Digital',
    categories: ['Web Development', 'WordPress'],
    tags: ['Business Website', 'Digital Marketing', 'Marketing Agency', 'SEO Services'],
    year: '2025',
    image: '/projects/1-1.webp',
    description: 'A professional digital marketing agency website designed to showcase services, strengthen brand credibility, and provide a seamless experience for potential clients.',
  },
  {
    id: 2,
    title: 'Healing With Aymen',
    categories: ['Web Development', 'WordPress'],
    tags: ['Healthcare Website', 'Psychology', 'Therapy','Mental Health' , 'Health & Wellness'],
    year: '2025',
    image: '/projects/2.webp',
    description: 'Professional counseling website designed with a calm, user-friendly layout to present therapy services, build trust, and help visitors easily find relevant support and contact information.',
  },
  {
    id: 3,
    title: 'AuraSkin Co.',
    categories: ['Web Development', 'Shopify'],
    tags: ['Shopify Store', 'Skincare Website', 'eCommerce Website', 'Beauty & Skincare'],
    year: '2024',
    image: '/projects/4.webp',
    description: 'Modern Shopify skincare store featuring elegant product displays, a calming sage-green and beige palette, and a responsive shopping experience. Access the website using the provided password-protected link.',
  },
  {
    id: 4,
    title: 'GymFitness',
    categories: ['Web Development', 'WordPress'],
    tags: ['Gym & Fitness Website', 'Business Website', 'Fitness Training', 'Membership Website'],
    year: '2024',
    image: '/projects/3.webp',
    description: 'A modern gym website showcasing fitness programs, workout facilities, and membership services through an engaging layout that encourages visitors to take the next step in their fitness journey.',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Client Name',
    role: 'Business Owner',
    avatar: '/placeholder.jpg',
    rating: 5,
    text: 'Client testimonials are currently being collected and will be added here to showcase real project experiences and feedback.',
  },
  {
    id: 2,
    name: 'Client Name',
    role: 'Founder',
    avatar: '/placeholder.jpg',
    rating: 5,
    text: 'Client testimonials are currently being collected and will be added here to showcase real project experiences and feedback.',
  },
  {
    id: 3,
    name: 'Client Name',
    role: 'Marketing Lead',
    avatar: '/placeholder.jpg',
    rating: 5,
    text: 'Client testimonials are currently being collected and will be added here to showcase real project experiences and feedback.',
  },
  {
    id: 4,
    name: 'Client Name',
    role: 'Business Owner',
    avatar: '/placeholder.jpg',
    rating: 5,
    text: 'Client testimonials are currently being collected and will be added here to showcase real project experiences and feedback.',
  },
];

export const faqs = [
  {
    id: 1,
    question: 'What type of websites do you build?',
    answer: 'I build WordPress business and corporate websites, Shopify stores, WooCommerce eCommerce websites, landing pages, portfolio websites and custom WordPress solutions.',
  },
  {
    id: 2,
    question: 'Can you redesign or improve my existing website?',
    answer: 'Yes! I can redesign your existing website to improve its layout, appearance, responsiveness, navigation and overall functionality while keeping your business goals in focus.',
  },
  {
    id: 3,
    question: 'Do you work with Shopify, Wix and WooCommerce?',
    answer: 'Yes, I work with Shopify, Wix and WooCommerce to build and customize online stores and business websites, including product pages, store layouts and essential eCommerce features.',
  },
  {
    id: 4,
    question: 'Can you optimize my website for SEO?',
    answer: 'Yes. I can improve SEO foundations such as page titles, meta descriptions, headings, URLs, internal links, image optimization and technical website structure. Search rankings also depend on competition, content quality, authority, indexing and ongoing SEO work.',
  },
  {
    id: 5,
    question: 'Will my website work on mobile devices?',
    answer: 'Yes, I build responsive websites that adapt to desktops, tablets and smartphones, providing a consistent browsing experience across different screen sizes.',
  },
  {
    id: 6,
    question: 'Do you offer website maintenance and speed optimization?',
    answer: 'Yes, I provide website maintenance, bug fixing, plugin and theme updates, layout corrections, performance optimization and troubleshooting to help keep your website running smoothly.',
  },
  {
    id: 7,
    question: 'Can you convert PSD or Figma designs into WordPress websites?',
    answer: 'Yes, I can convert PSD or Figma designs into responsive WordPress pages, focusing on accurate layouts, consistent styling, mobile compatibility and functional implementation.',
  },
];

export const stats = [
  { value: 'Web Development', label: 'Business & eCommerce' },
  { value: 'SEO-Friendly', label: 'Speed Optimization' },
    { value: 'Responsive', label: 'Website Development' },

];

export const processSteps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand your business, audience, goals, required pages, features and content before development begins.',
  },
  {
    number: '02',
    title: 'Plan',
    description: 'Define a clear page structure, content flow, functionality, and development plan based on your project requirements.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'Build responsive pages and features with the right WordPress, Shopify, and eCommerce tools.',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Test devices, review performance, fix issues, make final improvements, and prepare for launch.',
  },
];

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
];
