import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://ejotech.ineshomefinder.com';
const SITE_NAME = 'EJO TECK';
const DEFAULT_IMAGE = `${SITE_URL}/ejo_teck_logo_1794579230547.png`;

const pageMetadata: Record<string, { title: string; description: string; keywords: string }> = {
  '/': {
    title: 'Web Design & Software Development in Rwanda | EJO TECK',
    description: 'EJO TECK is a digital solutions team based in Musanze, Rwanda. We build responsive business websites, e-commerce stores, custom software, and provide IT support.',
    keywords: 'web design Rwanda, website development Rwanda, software development Rwanda, website designers Musanze, web developer Musanze, EJO TECK',
  },
  '/about': {
    title: 'About EJO TECK | Rwandan Digital Solutions Team',
    description: 'Meet EJO TECK, a technology team in Musanze, Rwanda, helping businesses improve their online presence with websites, software, and practical digital solutions.',
    keywords: 'about EJO TECK, technology company Rwanda, digital agency Musanze, Rwandan web developers',
  },
  '/services': {
    title: 'Web Development, Software & IT Services in Rwanda | EJO TECK',
    description: 'Explore EJO TECK services: business and e-commerce websites, custom software, UI/UX and graphic design, business automation, digital marketing, and IT support in Rwanda.',
    keywords: 'web development services Rwanda, custom software Rwanda, e-commerce website Rwanda, UI UX design, SEO services Rwanda, IT support Musanze',
  },
  '/products': {
    title: 'Digital Products & Solutions | EJO TECK Rwanda',
    description: 'Discover digital products and practical software solutions from EJO TECK, a web development and technology team based in Musanze, Rwanda.',
    keywords: 'digital products Rwanda, business software Rwanda, EJO TECK products, software solutions Musanze',
  },
  '/portfolio': {
    title: 'Website & Software Development Portfolio | EJO TECK',
    description: 'Explore website, e-commerce, web application, management system, and UI/UX demonstration projects by EJO TECK in Rwanda.',
    keywords: 'Rwanda web design portfolio, software development projects, website design examples, EJO TECK portfolio',
  },
  '/team': {
    title: 'Meet the EJO TECK Team | Technology Professionals in Rwanda',
    description: 'Meet the people behind EJO TECK, a collaborative technology team creating websites and digital solutions for businesses in Rwanda.',
    keywords: 'EJO TECK team, Rwandan developers, Musanze technology team, web development Rwanda',
  },
  '/contact': {
    title: 'Contact EJO TECK | Website Developers in Musanze, Rwanda',
    description: 'Contact EJO TECK in Musanze, Rwanda, to discuss a business website, e-commerce store, custom software, design, automation, or IT support project.',
    keywords: 'contact web developer Rwanda, website design Musanze, EJO TECK contact, software developer Rwanda',
  },
};

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

function setLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.rel = rel;
    document.head.appendChild(element);
  }
  element.href = href;
}

export function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = pageMetadata[pathname] ?? {
      title: 'EJO TECK | Digital Solutions in Rwanda',
      description: 'EJO TECK builds websites and digital solutions for businesses in Rwanda.',
      keywords: 'EJO TECK, digital solutions Rwanda',
    };
    const canonical = `${SITE_URL}${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}`;

    document.title = page.title;
    document.documentElement.lang = 'en';
    setMeta('name', 'description', page.description);
    setMeta('name', 'keywords', page.keywords);
    setMeta('name', 'author', SITE_NAME);
    setMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMeta('name', 'theme-color', '#10172E');

    setLink('canonical', canonical);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:locale', 'en_RW');
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:title', page.title);
    setMeta('property', 'og:description', page.description);
    setMeta('property', 'og:image', DEFAULT_IMAGE);
    setMeta('property', 'og:image:alt', 'EJO TECK digital solutions logo');

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', page.title);
    setMeta('name', 'twitter:description', page.description);
    setMeta('name', 'twitter:image', DEFAULT_IMAGE);
    setMeta('name', 'twitter:image:alt', 'EJO TECK digital solutions logo');

    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['Organization', 'ProfessionalService'],
          '@id': `${SITE_URL}/#organization`,
          name: SITE_NAME,
          url: SITE_URL,
          logo: DEFAULT_IMAGE,
          image: DEFAULT_IMAGE,
          description: 'EJO TECK provides web development, custom software, design, automation, and IT support for businesses in Rwanda.',
          email: 'ejotech@gmail.com',
          telephone: '+250796684379',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Musanze',
            addressRegion: 'Northern Province',
            addressCountry: 'RW',
          },
          areaServed: { '@type': 'Country', name: 'Rwanda' },
          knowsAbout: ['Web development', 'Software development', 'E-commerce', 'UI/UX design', 'Business automation', 'Search engine optimization', 'IT support'],
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          url: SITE_URL,
          name: SITE_NAME,
          inLanguage: 'en',
          publisher: { '@id': `${SITE_URL}/#organization` },
        },
        {
          '@type': 'WebPage',
          '@id': `${canonical}#webpage`,
          url: canonical,
          name: page.title,
          description: page.description,
          isPartOf: { '@id': `${SITE_URL}/#website` },
          about: { '@id': `${SITE_URL}/#organization` },
          inLanguage: 'en',
        },
      ],
    };

    let script = document.getElementById('ejo-teck-structured-data') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'ejo-teck-structured-data';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData);
  }, [pathname]);

  return null;
}
