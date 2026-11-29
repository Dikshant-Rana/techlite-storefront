import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');

// 1. Check template existence & capture cryptographic snapshot
if (!fs.existsSync(templatePath)) {
  console.error('Fatal Error: dist/index.html does not exist. Run "vite build" first.');
  process.exit(1);
}

const templateRaw = fs.readFileSync(templatePath, 'utf-8');
const templatePreHash = crypto.createHash('sha256').update(templateRaw).digest('hex');
const templatePreStat = fs.statSync(templatePath);

// 2. Validate required template markers
if (!templateRaw.includes('</head>')) {
  console.error('Fatal Error: dist/index.html missing required "</head>" tag.');
  process.exit(1);
}
if (!templateRaw.includes('<div id="root"></div>')) {
  console.error('Fatal Error: dist/index.html missing required \'<div id="root"></div>\'.');
  process.exit(1);
}
if (!/<title[\s>]/i.test(templateRaw)) {
  console.error('Fatal Error: dist/index.html missing required "<title>" tag.');
  process.exit(1);
}

// 3. Load servicesData reliably using Vite SSR module loader
const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom'
});

let servicesData;
try {
  const mod = await vite.ssrLoadModule('/src/data/servicesData.ts');
  servicesData = mod.servicesData;
} catch (err) {
  console.error('Fatal Error: Failed to load src/data/servicesData.ts via Vite SSR:', err);
  await vite.close();
  process.exit(1);
} finally {
  await vite.close();
}

// 4. Pre-flight validation of all service fields
if (!Array.isArray(servicesData) || servicesData.length !== 6) {
  console.error(`Fatal Validation Error: Expected 6 services, found ${servicesData?.length}`);
  process.exit(1);
}

const requiredStringFields = ['slug', 'title', 'category', 'desc', 'longDesc'];
const requiredArrayFields = ['services', 'problems', 'features', 'whyChooseUs', 'faqs'];

for (const [index, service] of servicesData.entries()) {
  const id = `Service #${index + 1} (${service?.slug || 'unknown'})`;

  if (!service.slug || typeof service.slug !== 'string' || !/^[a-z0-9-]+$/.test(service.slug)) {
    console.error(`Fatal Validation Error: ${id} has invalid slug: "${service?.slug}"`);
    process.exit(1);
  }

  for (const field of requiredStringFields) {
    if (!service[field] || typeof service[field] !== 'string' || service[field].trim().length === 0) {
      console.error(`Fatal Validation Error: ${id} missing required string field: "${field}"`);
      process.exit(1);
    }
  }

  if (!service.seo || typeof service.seo !== 'object') {
    console.error(`Fatal Validation Error: ${id} missing required "seo" object`);
    process.exit(1);
  }
  if (!service.seo.title || typeof service.seo.title !== 'string' || service.seo.title.trim().length < 10) {
    console.error(`Fatal Validation Error: ${id} has missing or too short seo.title`);
    process.exit(1);
  }
  if (!service.seo.description || typeof service.seo.description !== 'string' || service.seo.description.trim().length < 30) {
    console.error(`Fatal Validation Error: ${id} has missing or too short seo.description`);
    process.exit(1);
  }

  for (const field of requiredArrayFields) {
    if (!Array.isArray(service[field]) || service[field].length === 0) {
      console.error(`Fatal Validation Error: ${id} missing or empty array: "${field}"`);
      process.exit(1);
    }
  }
}
console.log('✓ Pre-flight validation passed for all 6 services.');

// Common site navigation & footer HTML
const headerNavHtml = `
    <header style="padding:1rem 1.5rem; border-bottom:1px solid #e2e8f0; font-family:sans-serif; background:#fff; display:flex; justify-content:space-between; align-items:center;">
      <a href="/" style="font-weight:bold; font-size:1.25rem; color:#0f172a; text-decoration:none;">TechLite Groups</a>
      <nav aria-label="Main Navigation" style="display:flex; gap:1.5rem; flex-wrap:wrap;">
        <a href="/" style="color:#334155; text-decoration:none; font-size:0.9rem;">Home</a>
        <a href="/services" style="color:#334155; text-decoration:none; font-size:0.9rem;">Services</a>
        <a href="/products" style="color:#334155; text-decoration:none; font-size:0.9rem;">Products</a>
        <a href="/downloads" style="color:#334155; text-decoration:none; font-size:0.9rem;">Downloads</a>
        <a href="/about" style="color:#334155; text-decoration:none; font-size:0.9rem;">About</a>
        <a href="/contact" style="color:#334155; text-decoration:none; font-size:0.9rem;">Contact</a>
      </nav>
    </header>`;

const footerNavHtml = `
    <footer style="padding:2rem 1.5rem; border-top:1px solid #e2e8f0; font-family:sans-serif; background:#f8fafc; text-align:center; color:#64748b; font-size:0.875rem; margin-top:3rem;">
      <p style="margin-bottom:0.75rem;"><strong>TechLite Groups</strong> &mdash; School Road, Hetauda-4, Makwanpur, Nepal</p>
      <p style="margin-bottom:0.75rem;">Phone: <a href="tel:+9779801944800" style="color:#066291; text-decoration:none;">+977 98019-44800</a> | <a href="tel:+9779801944803" style="color:#066291; text-decoration:none;">+977 98019-44803</a> | Email: <a href="mailto:techlitegroups@gmail.com" style="color:#066291; text-decoration:none;">techlitegroups@gmail.com</a></p>
      <nav aria-label="Footer Navigation" style="display:flex; justify-content:center; gap:1.25rem; flex-wrap:wrap; margin-bottom:1rem;">
        <a href="/" style="color:#64748b; text-decoration:none;">Home</a>
        <a href="/services" style="color:#64748b; text-decoration:none;">Services</a>
        <a href="/products" style="color:#64748b; text-decoration:none;">Products</a>
        <a href="/downloads" style="color:#64748b; text-decoration:none;">Downloads</a>
        <a href="/about" style="color:#64748b; text-decoration:none;">About</a>
        <a href="/contact" style="color:#64748b; text-decoration:none;">Contact</a>
      </nav>
      <p style="font-size:0.8rem; color:#94a3b8;">&copy; ${new Date().getFullYear()} TechLite Groups. All rights reserved.</p>
    </footer>`;

function cleanTemplate(rawTemplate, title, description, canonicalUrl, schemaObj) {
  let html = rawTemplate.replace(/<title[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(/<meta\s+[^>]*\bname=["']description["'][^>]*>\s*/gi, '');
  html = html.replace(/<link\s+[^>]*\brel=["']canonical["'][^>]*>\s*/gi, '');
  html = html.replace(/<meta\s+[^>]*\bproperty=["']og:(?:title|description|url|type|image|site_name|locale)["'][^>]*>\s*/gi, '');
  html = html.replace(/<meta\s+[^>]*\bname=["']twitter:(?:card|url|title|description|image)["'][^>]*>\s*/gi, '');

  const metaBlock = `
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="https://techlite.com.np/og-image.png" />
    <meta property="og:site_name" content="TechLite Groups" />
    <meta property="og:locale" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="https://techlite.com.np/og-image.png" />
    <script type="application/ld+json">${JSON.stringify(schemaObj)}</script>
  </head>`;

  html = html.replace('</head>', metaBlock);
  return html;
}

function runAssertions(pageName, html, expectedTitle, expectedH1) {
  const titleCount = (html.match(/<title[\s>]/gi) || []).length;
  if (titleCount !== 1) {
    console.error(`Fatal Assertion Error: ${pageName} has ${titleCount} <title> tags (expected exactly 1)`);
    process.exit(1);
  }

  const descCount = (html.match(/<meta[^>]*\bname=["']description["']/gi) || []).length;
  if (descCount !== 1) {
    console.error(`Fatal Assertion Error: ${pageName} has ${descCount} description meta tags (expected exactly 1)`);
    process.exit(1);
  }

  const canonicalCount = (html.match(/<link[^>]*\brel=["']canonical["']/gi) || []).length;
  if (canonicalCount !== 1) {
    console.error(`Fatal Assertion Error: ${pageName} has ${canonicalCount} canonical links (expected exactly 1)`);
    process.exit(1);
  }

  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) {
    console.error(`Fatal Assertion Error: ${pageName} has ${h1Count} <h1> tags (expected exactly 1)`);
    process.exit(1);
  }

  if (expectedTitle && !html.includes(`<title>${escapeHtml(expectedTitle)}</title>`)) {
    console.error(`Fatal Assertion Error: ${pageName} missing expected title: ${expectedTitle}`);
    process.exit(1);
  }

  if (expectedH1 && !html.includes(expectedH1) && !html.includes(escapeHtml(expectedH1))) {
    console.error(`Fatal Assertion Error: ${pageName} missing expected H1 text: ${expectedH1}`);
    process.exit(1);
  }

  if (html.includes('&amp;amp;') || html.includes('&amp;quot;') || html.includes('&amp;#039;')) {
    console.error(`Fatal Assertion Error: ${pageName} contains double-escaped HTML entities`);
    process.exit(1);
  }
}

// 5. Generate prerendered route HTML for each of the 6 dynamic services
for (const service of servicesData) {
  const routePath = `/services/${service.slug}`;
  const targetDir = path.join(distDir, 'services', service.slug);
  fs.mkdirSync(targetDir, { recursive: true });

  const canonicalUrl = `https://techlite.com.np${routePath}`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "name": "TechLite Groups",
        "image": "https://techlite.com.np/og-image.png",
        "telephone": "+977 9801944800",
        "email": "techlitegroups@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "School Road, Hetauda-4",
          "addressLocality": "Hetauda",
          "addressRegion": "Makwanpur",
          "addressCountry": "NP"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 27.428608,
          "longitude": 85.032705
        },
        "url": "https://techlite.com.np"
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://techlite.com.np/" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://techlite.com.np/services" },
          { "@type": "ListItem", "position": 3, "name": service.title, "item": canonicalUrl }
        ]
      },
      {
        "@type": "Service",
        "name": service.title,
        "description": service.seo.description,
        "serviceType": service.category,
        "provider": {
          "@type": "LocalBusiness",
          "name": "TechLite Groups",
          "url": "https://techlite.com.np"
        },
        "areaServed": {
          "@type": "AdministrativeArea",
          "name": "Hetauda, Makwanpur, Nepal"
        }
      }
    ]
  };

  const longDescHtml = service.longDesc
    .split('\n\n')
    .map(p => `<p style="line-height:1.7; color:#334155; margin-bottom:1rem;">${escapeHtml(p)}</p>`)
    .join('');

  const servicesListHtml = (service.services || [])
    .map(s => `<li style="margin-bottom:0.5rem; color:#334155;">${escapeHtml(s)}</li>`)
    .join('');

  const problemsListHtml = (service.problems || [])
    .map(p => `<li style="margin-bottom:0.5rem; color:#b91c1c;">${escapeHtml(p)}</li>`)
    .join('');

  const whyChooseUsHtml = (service.whyChooseUs || [])
    .map(w => `<li style="margin-bottom:0.5rem; color:#334155;">${escapeHtml(w)}</li>`)
    .join('');

  const featuresHtml = (service.features || [])
    .map(f => `<li style="margin-bottom:0.5rem; color:#334155;">${escapeHtml(f)}</li>`)
    .join('');

  const processHtml = (service.process || [])
    .map((step, idx) => `<li style="margin-bottom:0.75rem; color:#334155;"><strong>Step ${idx + 1}:</strong> ${escapeHtml(step)}</li>`)
    .join('');

  const faqsHtml = (service.faqs || [])
    .map(faq => `
      <article style="margin-bottom:1.5rem; border-bottom:1px solid #f1f5f9; padding-bottom:1rem;">
        <h3 style="font-size:1.1rem; color:#0f172a; margin-bottom:0.35rem;">${escapeHtml(faq.question)}</h3>
        <p style="color:#475569; line-height:1.6;">${escapeHtml(faq.answer)}</p>
      </article>`)
    .join('');

  const fallbackBody = `
  <div id="root">
    ${headerNavHtml}
    <main style="padding:2.5rem 1.5rem; max-width:1100px; margin:0 auto; font-family:sans-serif;">
      <nav aria-label="Breadcrumb" style="font-size:0.875rem; color:#64748b; margin-bottom:1rem;">
        <a href="/" style="color:#066291; text-decoration:none;">Home</a> / 
        <a href="/services" style="color:#066291; text-decoration:none;">Services</a> / 
        <span style="color:#64748b;">${escapeHtml(service.title)}</span>
      </nav>
      <span style="font-size:0.75rem; font-weight:bold; color:#066291; text-transform:uppercase; letter-spacing:0.05em; background:#f0f9ff; padding:0.25rem 0.75rem; border-radius:9999px; border:1px solid #e0f2fe;">${escapeHtml(service.category)}</span>
      <h1 style="font-size:2.5rem; font-weight:bold; color:#0f172a; margin:1rem 0 0.5rem 0; line-height:1.15;">${escapeHtml(service.title)}</h1>
      <p style="font-size:1.2rem; color:#475569; margin:0 0 2rem 0; line-height:1.6;">${escapeHtml(service.desc)}</p>
      
      <section style="margin-bottom:3rem;">
        <h2 style="font-size:1.75rem; font-weight:bold; color:#0f172a; margin-bottom:1rem;">About the Service</h2>
        ${longDescHtml}
      </section>

      <section style="margin-bottom:3rem;">
        <h2 style="font-size:1.75rem; font-weight:bold; color:#0f172a; margin-bottom:1rem;">What We Do (Service Scope)</h2>
        <ul style="padding-left:1.5rem; line-height:1.6;">${servicesListHtml}</ul>
      </section>

      <section style="margin-bottom:3rem;">
        <h2 style="font-size:1.75rem; font-weight:bold; color:#0f172a; margin-bottom:1rem;">Common Problems We Solve</h2>
        <ul style="padding-left:1.5rem; line-height:1.6;">${problemsListHtml}</ul>
      </section>

      <section style="margin-bottom:3rem;">
        <h2 style="font-size:1.75rem; font-weight:bold; color:#0f172a; margin-bottom:1rem;">Why Choose TechLite Groups</h2>
        <ul style="padding-left:1.5rem; line-height:1.6;">${whyChooseUsHtml}</ul>
      </section>

      <section style="margin-bottom:3rem;">
        <h2 style="font-size:1.75rem; font-weight:bold; color:#0f172a; margin-bottom:1rem;">Key Features & Guarantees</h2>
        <ul style="padding-left:1.5rem; line-height:1.6;">${featuresHtml}</ul>
      </section>

      ${service.process && service.process.length > 0 ? `
      <section style="margin-bottom:3rem;">
        <h2 style="font-size:1.75rem; font-weight:bold; color:#0f172a; margin-bottom:1rem;">Our Service Process</h2>
        <ol style="padding-left:1.5rem; line-height:1.6;">${processHtml}</ol>
      </section>` : ''}

      <section style="margin-bottom:3rem;">
        <h2 style="font-size:1.75rem; font-weight:bold; color:#0f172a; margin-bottom:1.5rem;">Frequently Asked Questions</h2>
        ${faqsHtml}
      </section>

      <section style="margin-top:3rem; padding:2rem; background:#f8fafc; border-radius:1rem; border:1px solid #e2e8f0;">
        <h2 style="font-size:1.5rem; font-weight:bold; color:#0f172a; margin-bottom:0.75rem;">Contact TechLite Groups in Hetauda</h2>
        <p style="color:#475569; margin-bottom:0.5rem;"><strong>Location:</strong> School Road, Hetauda-4, Makwanpur, Nepal</p>
        <p style="color:#475569; margin-bottom:0.5rem;"><strong>Phone:</strong> <a href="tel:+9779801944800" style="color:#066291; text-decoration:none;">+977 98019-44800</a> | <a href="tel:+9779801944803" style="color:#066291; text-decoration:none;">+977 98019-44803</a></p>
        <p style="color:#475569; margin-bottom:1rem;"><strong>Email:</strong> <a href="mailto:techlitegroups@gmail.com" style="color:#066291; text-decoration:none;">techlitegroups@gmail.com</a></p>
        <p><a href="/contact" style="display:inline-block; background:#066291; color:#fff; padding:0.75rem 1.5rem; border-radius:9999px; text-decoration:none; font-weight:bold; font-size:0.875rem;">Get in Touch &rarr;</a></p>
      </section>
    </main>
    ${footerNavHtml}
  </div>`;

  let html = cleanTemplate(templateRaw, service.seo.title, service.seo.description, canonicalUrl, schemaGraph);
  html = html.replace('<div id="root"></div>', fallbackBody);

  const expectedH1Text = `<h1 style="font-size:2.5rem; font-weight:bold; color:#0f172a; margin:1rem 0 0.5rem 0; line-height:1.15;">${escapeHtml(service.title)}</h1>`;
  runAssertions(service.slug, html, service.seo.title, expectedH1Text);

  const outputPath = path.join(targetDir, 'index.html');
  fs.writeFileSync(outputPath, html, 'utf-8');
  console.log(`✓ Prerendered & validated: /services/${service.slug} -> dist/services/${service.slug}/index.html`);
}

// 6. Generate prerendered route HTML for static sub-routes:
// /about, /services, /products, /downloads, /contact

const staticPages = [
  {
    path: '/about',
    dir: path.join(distDir, 'about'),
    title: 'About TechLite Groups | IT Specialists & Computer Repair in Hetauda',
    description: 'Learn about TechLite Groups in Hetauda, our experienced IT technicians, mission, and reliable computer, laptop repair, networking, and CCTV camera services.',
    canonical: 'https://techlite.com.np/about',
    h1: 'About TechLite Groups in Hetauda',
    schema: {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "About TechLite Groups in Hetauda",
      "url": "https://techlite.com.np/about",
      "description": "Learn about TechLite Groups in Hetauda, our experienced IT technicians, mission, and reliable computer, laptop repair, networking, and CCTV camera services."
    },
    body: `
      <nav aria-label="Breadcrumb" style="font-size:0.875rem; color:#64748b; margin-bottom:1rem;">
        <a href="/" style="color:#066291; text-decoration:none;">Home</a> / <span style="color:#64748b;">About Us</span>
      </nav>
      <span style="font-size:0.75rem; font-weight:bold; color:#066291; text-transform:uppercase; letter-spacing:0.05em; background:#f0f9ff; padding:0.25rem 0.75rem; border-radius:9999px; border:1px solid #e0f2fe;">Company Background</span>
      <h1 style="font-size:2.5rem; font-weight:bold; color:#0f172a; margin:1rem 0; line-height:1.15;">About TechLite Groups in Hetauda</h1>
      <p style="font-size:1.15rem; color:#475569; line-height:1.7; margin-bottom:2rem;">TechLite Groups is a premier technology solutions and computer service center located at School Road, Hetauda-4, Makwanpur. Founded with the mission to deliver trustworthy, certified IT solutions to homes, schools, retail shops, and corporate enterprises across the Bagmati province.</p>
      
      <section style="margin-bottom:2.5rem;">
        <h2 style="font-size:1.75rem; font-weight:bold; color:#0f172a; margin-bottom:1rem;">Our Mission &amp; Values</h2>
        <p style="color:#475569; line-height:1.7; margin-bottom:1rem;">We believe in precision diagnostics, complete transparency, and long-term customer relationships. We never recommend unnecessary replacements; we troubleshoot down to the component level and use only genuine manufacturer-grade parts.</p>
      </section>

      <section style="margin-bottom:2.5rem;">
        <h2 style="font-size:1.75rem; font-weight:bold; color:#0f172a; margin-bottom:1rem;">Our Core Technical Expertise</h2>
        <ul style="padding-left:1.5rem; line-height:1.8; color:#334155;">
          <li><strong>Computer &amp; Laptop Servicing:</strong> Chip-level motherboard repair, screen replacements, keyboard repairs, thermal servicing, and SSD/RAM hardware upgrades.</li>
          <li><strong>CCTV Surveillance Systems:</strong> Dahua, Hikvision, Imou, and Tapo IP/HD camera installations, NVR/DVR configurations, neat cabling, and remote smartphone monitoring.</li>
          <li><strong>Network Infrastructure:</strong> Office LAN wiring, managed switches, Wi-Fi 6 mesh routers, firewall configurations, and inter-floor cabling.</li>
          <li><strong>Printer Repair &amp; Maintenance:</strong> Epson, Canon, HP, and Brother inkjet, laser, and tank printer servicing with original ink and toner replenishment.</li>
          <li><strong>Data Recovery:</strong> Recovery from crashed operating systems, corrupted hard drives, and flash memory.</li>
        </ul>
      </section>

      <section style="margin-bottom:2.5rem;">
        <h2 style="font-size:1.75rem; font-weight:bold; color:#0f172a; margin-bottom:1rem;">Meet Our Leadership &amp; Engineering Team</h2>
        <p style="color:#475569; line-height:1.7; margin-bottom:1rem;">Our multidisciplinary technical team includes Sushil Gautam (Head Technician with 10+ years experience), Saajan Rai, Bibek Rai, Ashish Gautam, Paurakh Subedi, Rupak Rai, Manik Neupane, and Kushal Gautam. Every technician undergoes continuous training on modern hardware protocols.</p>
      </section>

      <section style="padding:2rem; background:#f8fafc; border-radius:1rem; border:1px solid #e2e8f0;">
        <h2 style="font-size:1.5rem; font-weight:bold; color:#0f172a; margin-bottom:0.75rem;">Visit Our Workshop in Hetauda</h2>
        <p style="color:#475569; margin-bottom:0.5rem;"><strong>Address:</strong> School Road, Hetauda-4, Makwanpur, Nepal</p>
        <p style="color:#475569; margin-bottom:1rem;"><strong>Phone:</strong> <a href="tel:+9779801944800" style="color:#066291;">+977 98019-44800</a> | <a href="tel:+9779801944803" style="color:#066291;">+977 98019-44803</a></p>
        <a href="/contact" style="display:inline-block; background:#066291; color:#fff; padding:0.75rem 1.5rem; border-radius:9999px; text-decoration:none; font-weight:bold; font-size:0.875rem;">Contact Us Today &rarr;</a>
      </section>`
  },
  {
    path: '/services',
    dir: path.join(distDir, 'services'),
    title: 'Our Technical Services Catalog in Hetauda | TechLite Groups',
    description: 'Professional computer repair, CCTV camera installation, network wiring, printer servicing, and data recovery in Hetauda by TechLite Groups.',
    canonical: 'https://techlite.com.np/services',
    h1: 'Our Technical Services Catalog in Hetauda',
    schema: {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "TechLite Groups IT Services in Hetauda",
      "url": "https://techlite.com.np/services",
      "description": "Professional computer repair, CCTV camera installation, network wiring, printer servicing, and data recovery in Hetauda."
    },
    body: `
      <nav aria-label="Breadcrumb" style="font-size:0.875rem; color:#64748b; margin-bottom:1rem;">
        <a href="/" style="color:#066291; text-decoration:none;">Home</a> / <span style="color:#64748b;">Services</span>
      </nav>
      <span style="font-size:0.75rem; font-weight:bold; color:#066291; text-transform:uppercase; letter-spacing:0.05em; background:#f0f9ff; padding:0.25rem 0.75rem; border-radius:9999px; border:1px solid #e0f2fe;">Technology Solutions</span>
      <h1 style="font-size:2.5rem; font-weight:bold; color:#0f172a; margin:1rem 0; line-height:1.15;">Our Technical Services Catalog in Hetauda</h1>
      <p style="font-size:1.15rem; color:#475569; line-height:1.7; margin-bottom:2rem;">Explore our comprehensive range of computer repairs, CCTV surveillance setups, router networking configurations, printer servicing, and data recovery solutions designed specifically for businesses and residents in Hetauda and Makwanpur.</p>
      
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:1.5rem; margin-bottom:3rem;">
        ${servicesData.map(svc => `
          <article style="border:1px solid #e2e8f0; background:#fff; padding:1.75rem; border-radius:0.75rem;">
            <span style="font-size:0.75rem; font-weight:bold; color:#64748b; text-transform:uppercase; letter-spacing:0.05em;">${escapeHtml(svc.category)}</span>
            <h2 style="font-size:1.35rem; font-weight:bold; color:#0f172a; margin:0.5rem 0 0.75rem 0;">
              <a href="/services/${svc.slug}" style="color:#0f172a; text-decoration:none;">${escapeHtml(svc.title)}</a>
            </h2>
            <p style="color:#475569; line-height:1.6; margin-bottom:1.25rem; font-size:0.95rem;">${escapeHtml(svc.desc)}</p>
            <a href="/services/${svc.slug}" style="color:#066291; font-weight:bold; text-decoration:none; font-size:0.875rem;">View Full Service Scope &rarr;</a>
          </article>
        `).join('')}
      </div>

      <section style="margin-bottom:2.5rem;">
        <h2 style="font-size:1.75rem; font-weight:bold; color:#0f172a; margin-bottom:1rem;">Why Businesses in Hetauda Choose Us</h2>
        <ul style="padding-left:1.5rem; line-height:1.8; color:#334155;">
          <li>Same-day diagnostics for laptops and desktop computers.</li>
          <li>Experienced technicians who come directly to your office or residence.</li>
          <li>Genuine spare parts with standard replacement warranties.</li>
          <li>Structured cabling and clean CCTV installations with zero messy wiring.</li>
        </ul>
      </section>`
  },
  {
    path: '/products',
    dir: path.join(distDir, 'products'),
    title: 'Computer Products & IT Hardware in Hetauda | TechLite Groups',
    description: 'Browse genuine laptops, desktops, CCTV systems, routers, printers, and computer accessories with official warranty at TechLite Groups in Hetauda.',
    canonical: 'https://techlite.com.np/products',
    h1: 'Genuine Technology Products in Hetauda',
    schema: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Computer Products & IT Hardware in Hetauda",
      "url": "https://techlite.com.np/products",
      "description": "Browse genuine laptops, desktops, CCTV systems, routers, printers, and computer accessories with official warranty at TechLite Groups in Hetauda."
    },
    body: `
      <nav aria-label="Breadcrumb" style="font-size:0.875rem; color:#64748b; margin-bottom:1rem;">
        <a href="/" style="color:#066291; text-decoration:none;">Home</a> / <span style="color:#64748b;">Products</span>
      </nav>
      <span style="font-size:0.75rem; font-weight:bold; color:#066291; text-transform:uppercase; letter-spacing:0.05em; background:#f0f9ff; padding:0.25rem 0.75rem; border-radius:9999px; border:1px solid #e0f2fe;">Hardware Showcase</span>
      <h1 style="font-size:2.5rem; font-weight:bold; color:#0f172a; margin:1rem 0; line-height:1.15;">Genuine Technology Products in Hetauda</h1>
      <p style="font-size:1.15rem; color:#475569; line-height:1.7; margin-bottom:2rem;">TechLite Groups sells genuine IT hardware from top global manufacturers. Every product includes official warranty support and pre-delivery testing by our certified technicians.</p>
      
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:1.5rem; margin-bottom:3rem;">
        <div style="border:1px solid #e2e8f0; padding:1.5rem; border-radius:0.75rem; background:#fff;">
          <h2 style="font-size:1.25rem; font-weight:bold; color:#0f172a; margin-bottom:0.5rem;">Laptops &amp; Notebooks</h2>
          <p style="color:#475569; line-height:1.6; font-size:0.95rem;">Dell Inspiron &amp; Latitude, HP Pavilion, Lenovo ThinkPad, Acer Aspire, and ASUS ZenBook models for office, study, and creative workloads.</p>
        </div>
        <div style="border:1px solid #e2e8f0; padding:1.5rem; border-radius:0.75rem; background:#fff;">
          <h2 style="font-size:1.25rem; font-weight:bold; color:#0f172a; margin-bottom:0.5rem;">Desktop Computers &amp; Custom PCs</h2>
          <p style="color:#475569; line-height:1.6; font-size:0.95rem;">Pre-assembled branded Dell/HP desktop towers and custom-built gaming and editing rigs built to your exact specifications.</p>
        </div>
        <div style="border:1px solid #e2e8f0; padding:1.5rem; border-radius:0.75rem; background:#fff;">
          <h2 style="font-size:1.25rem; font-weight:bold; color:#0f172a; margin-bottom:0.5rem;">Printers &amp; Scanners</h2>
          <p style="color:#475569; line-height:1.6; font-size:0.95rem;">Ink-tank and laser printers from Brother, Canon, Epson, and Pantum with high page-yield and cost-effective printing.</p>
        </div>
        <div style="border:1px solid #e2e8f0; padding:1.5rem; border-radius:0.75rem; background:#fff;">
          <h2 style="font-size:1.25rem; font-weight:bold; color:#0f172a; margin-bottom:0.5rem;">CCTV Security Systems</h2>
          <p style="color:#475569; line-height:1.6; font-size:0.95rem;">High-definition night vision dome and bullet cameras from Dahua, Imou, Hikvision, and TP-Link Tapo with smart mobile app viewing.</p>
        </div>
        <div style="border:1px solid #e2e8f0; padding:1.5rem; border-radius:0.75rem; background:#fff;">
          <h2 style="font-size:1.25rem; font-weight:bold; color:#0f172a; margin-bottom:0.5rem;">Networking Equipment</h2>
          <p style="color:#475569; line-height:1.6; font-size:0.95rem;">Dual-band Wi-Fi 6 routers, range extenders, gigabit switches, optical fiber patch cables, and access points from TP-Link and D-Link.</p>
        </div>
        <div style="border:1px solid #e2e8f0; padding:1.5rem; border-radius:0.75rem; background:#fff;">
          <h2 style="font-size:1.25rem; font-weight:bold; color:#0f172a; margin-bottom:0.5rem;">Computer Peripherals &amp; Upgrades</h2>
          <p style="color:#475569; line-height:1.6; font-size:0.95rem;">Solid State Drives (Kingston, Crucial, Western Digital), DDR4/DDR5 RAM, mechanical keyboards, ergonomic mice, monitors, and cables.</p>
        </div>
      </div>`
  },
  {
    path: '/downloads',
    dir: path.join(distDir, 'downloads'),
    title: 'Download Center & Drivers Portal | TechLite Groups Hetauda',
    description: 'Download verified software, printer drivers, utilities, browsers, and office applications from TechLite Groups download portal.',
    canonical: 'https://techlite.com.np/downloads',
    h1: 'Download Center & Utility Tools',
    schema: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "TechLite Groups Download Center",
      "url": "https://techlite.com.np/downloads",
      "description": "Download verified software, printer drivers, utilities, browsers, and office applications."
    },
    body: `
      <nav aria-label="Breadcrumb" style="font-size:0.875rem; color:#64748b; margin-bottom:1rem;">
        <a href="/" style="color:#066291; text-decoration:none;">Home</a> / <span style="color:#64748b;">Downloads</span>
      </nav>
      <span style="font-size:0.75rem; font-weight:bold; color:#066291; text-transform:uppercase; letter-spacing:0.05em; background:#f0f9ff; padding:0.25rem 0.75rem; border-radius:9999px; border:1px solid #e0f2fe;">Utility &amp; Drivers Portal</span>
      <h1 style="font-size:2.5rem; font-weight:bold; color:#0f172a; margin:1rem 0; line-height:1.15;">Download Center &amp; Utility Tools</h1>
      <p style="font-size:1.15rem; color:#475569; line-height:1.7; margin-bottom:2rem;">Access verified, malware-free software tools, device drivers, and utilities maintained by the TechLite technical support team in Hetauda.</p>
      
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:1.5rem; margin-bottom:3rem;">
        <div style="border:1px solid #e2e8f0; padding:1.5rem; border-radius:0.75rem; background:#fff;">
          <h2 style="font-size:1.25rem; font-weight:bold; color:#0f172a; margin-bottom:0.5rem;">CCTV Viewing Software</h2>
          <p style="color:#475569; line-height:1.6; font-size:0.95rem;">SmartPSS, ConfigTool, DMSS, and general surveillance tools to view and manage security camera footage from your computer.</p>
        </div>
        <div style="border:1px solid #e2e8f0; padding:1.5rem; border-radius:0.75rem; background:#fff;">
          <h2 style="font-size:1.25rem; font-weight:bold; color:#0f172a; margin-bottom:0.5rem;">Printer &amp; Scanner Drivers</h2>
          <p style="color:#475569; line-height:1.6; font-size:0.95rem;">Official drivers for Epson L-series, Canon Pixma, Brother DCP series, and HP LaserJet printers compatible with Windows 10 &amp; 11.</p>
        </div>
        <div style="border:1px solid #e2e8f0; padding:1.5rem; border-radius:0.75rem; background:#fff;">
          <h2 style="font-size:1.25rem; font-weight:bold; color:#0f172a; margin-bottom:0.5rem;">Remote Support &amp; Utilities</h2>
          <p style="color:#475569; line-height:1.6; font-size:0.95rem;">AnyDesk for remote assistance, TeamViewer, WinRAR archiver, VLC media player, and Google Chrome web browser.</p>
        </div>
      </div>`
  },
  {
    path: '/contact',
    dir: path.join(distDir, 'contact'),
    title: 'Contact TechLite Groups | IT Support & Computer Repair in Hetauda',
    description: 'Contact TechLite Groups in Hetauda for computer repair, laptop servicing, CCTV installation, network setup, printer servicing, and technical support.',
    canonical: 'https://techlite.com.np/contact',
    h1: 'Contact Our Support Team in Hetauda',
    schema: {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Contact TechLite Groups in Hetauda",
      "url": "https://techlite.com.np/contact",
      "description": "Contact TechLite Groups in Hetauda for computer repair, laptop servicing, CCTV installation, network setup, printer servicing, and technical support."
    },
    body: `
      <nav aria-label="Breadcrumb" style="font-size:0.875rem; color:#64748b; margin-bottom:1rem;">
        <a href="/" style="color:#066291; text-decoration:none;">Home</a> / <span style="color:#64748b;">Contact Us</span>
      </nav>
      <span style="font-size:0.75rem; font-weight:bold; color:#066291; text-transform:uppercase; letter-spacing:0.05em; background:#f0f9ff; padding:0.25rem 0.75rem; border-radius:9999px; border:1px solid #e0f2fe;">Get In Touch</span>
      <h1 style="font-size:2.5rem; font-weight:bold; color:#0f172a; margin:1rem 0; line-height:1.15;">Contact Our Support Team in Hetauda</h1>
      <p style="font-size:1.15rem; color:#475569; line-height:1.7; margin-bottom:2rem;">Have a question, need urgent computer repair, or looking for a price quotation on CCTV or networking installation? Reach out to our technicians directly.</p>
      
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:2rem; margin-bottom:3rem;">
        <div style="border:1px solid #e2e8f0; padding:2rem; border-radius:1rem; background:#f8fafc;">
          <h2 style="font-size:1.5rem; font-weight:bold; color:#0f172a; margin-bottom:1rem;">Our Office Location</h2>
          <p style="color:#475569; line-height:1.6; margin-bottom:0.5rem;"><strong>TechLite Groups</strong></p>
          <p style="color:#475569; line-height:1.6; margin-bottom:0.5rem;">School Road, Hetauda-4</p>
          <p style="color:#475569; line-height:1.6; margin-bottom:1rem;">Makwanpur, Bagmati Province, Nepal (Postal Code: 44107)</p>
          <p style="color:#475569; line-height:1.6;"><strong>Opening Hours:</strong></p>
          <p style="color:#475569; line-height:1.6;">Sunday &ndash; Friday: 9:00 AM &ndash; 7:00 PM</p>
          <p style="color:#475569; line-height:1.6;">Saturday: Closed (Emergency Support on-call)</p>
        </div>

        <div style="border:1px solid #e2e8f0; padding:2rem; border-radius:1rem; background:#f8fafc;">
          <h2 style="font-size:1.5rem; font-weight:bold; color:#0f172a; margin-bottom:1rem;">Direct Contact Channels</h2>
          <p style="color:#475569; line-height:1.6; margin-bottom:0.75rem;"><strong>Primary Phone:</strong> <a href="tel:+9779801944800" style="color:#066291; text-decoration:none;">+977 98019-44800</a></p>
          <p style="color:#475569; line-height:1.6; margin-bottom:0.75rem;"><strong>Alternate Phone:</strong> <a href="tel:+9779801944803" style="color:#066291; text-decoration:none;">+977 98019-44803</a></p>
          <p style="color:#475569; line-height:1.6; margin-bottom:0.75rem;"><strong>Email:</strong> <a href="mailto:techlitegroups@gmail.com" style="color:#066291; text-decoration:none;">techlitegroups@gmail.com</a></p>
          <p style="color:#475569; line-height:1.6;"><strong>On-Site Visits:</strong> Available across Hetauda, Makwanpur, and surrounding industrial corridors.</p>
        </div>
      </div>`
  }
];

for (const page of staticPages) {
  fs.mkdirSync(page.dir, { recursive: true });

  const fallbackBody = `
  <div id="root">
    ${headerNavHtml}
    <main style="padding:2.5rem 1.5rem; max-width:1100px; margin:0 auto; font-family:sans-serif;">
      ${page.body}
    </main>
    ${footerNavHtml}
  </div>`;

  let html = cleanTemplate(templateRaw, page.title, page.description, page.canonical, page.schema);
  html = html.replace('<div id="root"></div>', fallbackBody);

  runAssertions(page.path, html, page.title, page.h1);

  const outputPath = path.join(page.dir, 'index.html');
  fs.writeFileSync(outputPath, html, 'utf-8');
  console.log(`✓ Prerendered & validated: ${page.path} -> ${outputPath}`);
}

// 7. Cryptographic Root-Shell Integrity Verification (verifies template was not mutated during sub-routes)
const templatePostRaw = fs.readFileSync(templatePath, 'utf-8');
const templatePostHash = crypto.createHash('sha256').update(templatePostRaw).digest('hex');
const templatePostStat = fs.statSync(templatePath);

if (templatePreHash !== templatePostHash || templatePreStat.size !== templatePostStat.size) {
  console.error(`FATAL INTEGRITY ERROR: dist/index.html was modified during sub-page prerender execution!`);
  console.error(`Pre-hash:  ${templatePreHash} (${templatePreStat.size} bytes)`);
  console.error(`Post-hash: ${templatePostHash} (${templatePostStat.size} bytes)`);
  process.exit(1);
}

if (!templatePostRaw.includes('<div id="root"></div>')) {
  console.error('FATAL INTEGRITY ERROR: dist/index.html #root container was altered!');
  process.exit(1);
}

console.log(`✓ dist/index.html integrity verified: SHA-256 ${templatePostHash} (unmodified)`);
console.log('✓ Build-time prerendering completed successfully for all 11 sub-routes.');

// 8. Generate prerendered route HTML for Homepage (/) -> dist/index.html
console.log('Generating build-time prerendered HTML for Homepage (/)...');

const homeFaqs = [
  {
    question: "Where can I get reliable computer and laptop repair in Hetauda?",
    answer: "TechLite Groups is located at School Road, Hetauda-4. We diagnose and repair laptops and desktop computers from Dell, HP, Lenovo, Acer, Asus, and Apple. Services include cracked screen replacements, battery fixing, overheating fan servicing, keyboard replacements, and motherboard troubleshooting."
  },
  {
    question: "Do you provide CCTV camera installation and maintenance in Hetauda?",
    answer: "Yes, we install high-definition CCTV security camera systems for homes, retail shops, offices, and warehouses across Hetauda and Makwanpur. Our systems include night vision cameras, DVR/NVR recorders, hard drives, neat wiring, and remote mobile viewing setup on your smartphone."
  },
  {
    question: "Can you help speed up my slow computer or laptop?",
    answer: "Yes! In most cases, installing a high-speed Solid-State Drive (SSD) and expanding your RAM makes older laptops and desktops up to 10 times faster. We clone your operating system and files with zero data loss, completing standard SSD and RAM upgrades on the same day."
  },
  {
    question: "What networking and router setup services do you offer in Hetauda?",
    answer: "We provide complete home and office networking services, including Wi-Fi router setup, signal range extenders, structured LAN cabling, and smart mesh network configurations to eliminate dead zones in multi-story houses and office buildings."
  },
  {
    question: "Do your technicians visit on-site for office IT support?",
    answer: "Yes. For corporate networks, CCTV cabling, printer maintenance, and multi-system setups, our certified technicians provide on-site service visits throughout Hetauda and surrounding areas."
  }
];

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://techlite.com.np/#website",
      "url": "https://techlite.com.np/",
      "name": "TechLite Groups",
      "description": "Computer Repair, CCTV Installation & IT Services in Hetauda",
      "publisher": { "@id": "https://techlite.com.np/#organization" }
    },
    {
      "@type": ["LocalBusiness", "ComputerStore"],
      "@id": "https://techlite.com.np/#localbusiness",
      "name": "TechLite Groups",
      "alternateName": ["Techlite Groups Hetauda", "Techlite IT Services"],
      "image": "https://techlite.com.np/og-image.png",
      "logo": "https://techlite.com.np/favicon.png",
      "telephone": "+977 9801944800",
      "email": "techlitegroups@gmail.com",
      "url": "https://techlite.com.np/",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "School Road, Hetauda-4",
        "addressLocality": "Hetauda",
        "addressRegion": "Makwanpur",
        "postalCode": "44107",
        "addressCountry": "NP"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 27.428608,
        "longitude": 85.032705
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "09:00",
          "closes": "19:00"
        }
      ],
      "priceRange": "$$",
      "areaServed": [
        { "@type": "AdministrativeArea", "name": "Hetauda" },
        { "@type": "AdministrativeArea", "name": "Makwanpur" }
      ],
      "sameAs": [
        "https://www.facebook.com/techlitegroups",
        "https://www.instagram.com/techlitegroups/",
        "https://www.tiktok.com/@techlitegroups"
      ]
    },
    {
      "@type": "Organization",
      "@id": "https://techlite.com.np/#organization",
      "name": "TechLite Groups",
      "url": "https://techlite.com.np/",
      "logo": "https://techlite.com.np/favicon.png",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+977-9801944800",
        "contactType": "customer service",
        "areaServed": "NP",
        "availableLanguage": ["en", "ne"]
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://techlite.com.np/#faq",
      "mainEntity": homeFaqs.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    }
  ]
};

const homeServicesListHtml = servicesData
  .map(svc => `
    <article style="border:1px solid #e2e8f0; background:#fff; padding:1.5rem; border-radius:0.75rem; margin-bottom:1.5rem;">
      <span style="font-size:0.75rem; font-weight:bold; color:#64748b; text-transform:uppercase; letter-spacing:0.05em;">${escapeHtml(svc.category)}</span>
      <h3 style="font-size:1.25rem; font-weight:bold; color:#0f172a; margin:0.5rem 0 0.75rem 0;">
        <a href="/services/${svc.slug}" style="color:#0f172a; text-decoration:none;">${escapeHtml(svc.title)}</a>
      </h3>
      <p style="color:#475569; line-height:1.6; margin-bottom:1rem; font-size:0.95rem;">${escapeHtml(svc.desc)}</p>
      <a href="/services/${svc.slug}" style="color:#066291; font-weight:600; text-decoration:none; font-size:0.875rem;">Learn More &rarr;</a>
    </article>`)
  .join('');

const homeFaqsHtml = homeFaqs
  .map(faq => `
    <article style="margin-bottom:1.5rem; border-bottom:1px solid #f1f5f9; padding-bottom:1rem;">
      <h3 style="font-size:1.1rem; color:#0f172a; margin-bottom:0.35rem;">${escapeHtml(faq.question)}</h3>
      <p style="color:#475569; line-height:1.6; font-size:0.95rem;">${escapeHtml(faq.answer)}</p>
    </article>`)
  .join('');

const homeFallbackBody = `
  <div id="root">
    ${headerNavHtml}
    <main style="padding:2.5rem 1.5rem; max-width:1100px; margin:0 auto; font-family:sans-serif;">
      
      <!-- HERO SECTION -->
      <section style="margin-bottom:3.5rem;">
        <span style="font-size:0.75rem; font-weight:bold; color:#066291; text-transform:uppercase; letter-spacing:0.05em; background:#f0f9ff; padding:0.25rem 0.75rem; border-radius:9999px; border:1px solid #e0f2fe;">Serving Businesses, Organizations, Schools &amp; Homes</span>
        <h1 style="font-size:2.5rem; font-weight:bold; color:#0f172a; margin:1rem 0; line-height:1.15;">Your Trusted <span style="color:#066291;">Technology</span> Partner</h1>
        <p style="font-size:1.15rem; color:#475569; margin-bottom:1.5rem; line-height:1.6; max-width:48rem;">Your trusted specialist for professional computer &amp; laptop repair, CCTV security camera installation, router setup &amp; networking services, genuine hardware upgrades, and complete IT support.</p>
        
        <div style="display:flex; flex-wrap:wrap; gap:0.75rem; margin-bottom:2rem;">
          <a href="/services" style="background:#066291; color:#fff; padding:0.75rem 1.5rem; border-radius:9999px; text-decoration:none; font-weight:bold; font-size:0.875rem;">Our Services &rarr;</a>
          <a href="/downloads" style="border:1px solid #066291; color:#066291; padding:0.75rem 1.5rem; border-radius:9999px; text-decoration:none; font-weight:bold; font-size:0.875rem;">Downloads</a>
          <a href="tel:9801944800" style="border:1px solid #066291; color:#066291; padding:0.75rem 1.5rem; border-radius:9999px; text-decoration:none; font-weight:bold; font-size:0.875rem;">Call: +977 98019-44800</a>
        </div>

        <!-- QUICK INTERNAL LINKS (HIGH PRIORITY INTERNAL LINKS) -->
        <nav aria-label="Core Services Links" style="padding-top:1.25rem; border-top:1px solid #f1f5f9; display:flex; flex-wrap:wrap; gap:0.6rem;">
          <a href="/services/laptop-desktop-printer-repair" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:9999px; padding:0.4rem 0.9rem; font-size:0.8rem; font-weight:600; color:#334155; text-decoration:none;">Laptop &amp; Computer Repair</a>
          <a href="/services/laptop-desktop-printer-repair" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:9999px; padding:0.4rem 0.9rem; font-size:0.8rem; font-weight:600; color:#334155; text-decoration:none;">Printer Repair &amp; Maintenance</a>
          <a href="/services/cctv-installation-servicing" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:9999px; padding:0.4rem 0.9rem; font-size:0.8rem; font-weight:600; color:#334155; text-decoration:none;">CCTV Installation &amp; Servicing</a>
          <a href="/services/computer-hardware-upgrades" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:9999px; padding:0.4rem 0.9rem; font-size:0.8rem; font-weight:600; color:#334155; text-decoration:none;">Hardware &amp; SSD Upgrades</a>
          <a href="/services/router-setup-network-wiring" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:9999px; padding:0.4rem 0.9rem; font-size:0.8rem; font-weight:600; color:#334155; text-decoration:none;">Router Setup &amp; Networking Services</a>
          <a href="/services/custom-pc-building" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:9999px; padding:0.4rem 0.9rem; font-size:0.8rem; font-weight:600; color:#334155; text-decoration:none;">Custom PC Building</a>
          <a href="/services/data-recovery-software-installation" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:9999px; padding:0.4rem 0.9rem; font-size:0.8rem; font-weight:600; color:#334155; text-decoration:none;">Data Recovery &amp; Software Installation</a>
          <a href="/products" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:9999px; padding:0.4rem 0.9rem; font-size:0.8rem; font-weight:600; color:#334155; text-decoration:none;">IT &amp; Tech Products</a>
          <a href="/downloads" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:9999px; padding:0.4rem 0.9rem; font-size:0.8rem; font-weight:600; color:#334155; text-decoration:none;">Software Drivers &amp; Utilities</a>
        </nav>
      </section>

      <!-- WHO WE ARE SECTION -->
      <section style="margin-bottom:3.5rem; padding:2rem; background:#f8fafc; border-radius:1rem; border:1px solid #e2e8f0;">
        <span style="font-size:0.75rem; font-weight:bold; color:#066291; text-transform:uppercase; letter-spacing:0.05em;">Who We Are</span>
        <h2 style="font-size:1.75rem; font-weight:bold; color:#0f172a; margin:0.5rem 0 1rem 0;">Reliable IT Services &amp; Computer Solutions</h2>
        <p style="color:#475569; line-height:1.7; margin-bottom:1rem;">Located at School Road, Hetauda-4, TechLite Groups is a premier technology solutions provider in Makwanpur. We specialize in comprehensive IT services, including precision laptop repair, desktop computer troubleshooting, structured networking services, and CCTV camera installations.</p>
        <p style="color:#475569; line-height:1.7; margin-bottom:1.5rem;">Whether you need a quick hardware repair for your personal laptop or full-scale network infrastructure deployment for your office, school, or retail shop, our certified technicians bring over a decade of hands-on expertise to solve your technical challenges with genuine parts and guaranteed service.</p>
        <a href="/about" style="color:#066291; font-weight:bold; text-decoration:none;">Learn About Us &rarr;</a>
      </section>

      <!-- SERVICES SECTION -->
      <section style="margin-bottom:3.5rem;">
        <span style="font-size:0.75rem; font-weight:bold; color:#066291; text-transform:uppercase; letter-spacing:0.05em;">What We Offer</span>
        <h2 style="font-size:1.75rem; font-weight:bold; color:#0f172a; margin:0.5rem 0 0.5rem 0;">Professional IT &amp; Computer Repair Services</h2>
        <p style="color:#475569; line-height:1.6; margin-bottom:1.5rem;">From laptop &amp; desktop repairs to CCTV surveillance and network cabling, explore our specialized IT services designed for businesses and home users.</p>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:1.5rem;">
          ${homeServicesListHtml}
        </div>
      </section>

      <!-- DOWNLOADS & PRODUCTS HIGHLIGHT -->
      <section style="margin-bottom:3.5rem; display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:1.5rem;">
        <div style="border:1px solid #e2e8f0; padding:2rem; border-radius:1rem; background:#fff;">
          <h2 style="font-size:1.5rem; font-weight:bold; color:#0f172a; margin-bottom:0.75rem;">Software &amp; Resource Library</h2>
          <p style="color:#475569; line-height:1.6; margin-bottom:1.25rem;">Download essential CCTV viewing software, printer drivers, Windows utilities, and office application installers tested and verified by our technicians.</p>
          <a href="/downloads" style="color:#066291; font-weight:bold; text-decoration:none;">Browse Download Center &rarr;</a>
        </div>
        <div style="border:1px solid #e2e8f0; padding:2rem; border-radius:1rem; background:#fff;">
          <h2 style="font-size:1.5rem; font-weight:bold; color:#0f172a; margin-bottom:0.75rem;">Technology Products</h2>
          <p style="color:#475569; line-height:1.6; margin-bottom:1.25rem;">We sell genuine laptops, custom desktop PCs, printers, Dahua CCTV systems, Wi-Fi routers, and authentic accessories with official brand warranty.</p>
          <a href="/products" style="color:#066291; font-weight:bold; text-decoration:none;">View All Products &rarr;</a>
        </div>
      </section>

      <!-- HOW WE WORK -->
      <section style="margin-bottom:3.5rem;">
        <h2 style="font-size:1.75rem; font-weight:bold; color:#0f172a; margin-bottom:1rem;">How We Work</h2>
        <ol style="padding-left:1.5rem; line-height:1.8; color:#334155;">
          <li><strong>Contact Us:</strong> Call, email, or visit our store at School Road, Hetauda-4 to explain your technical problem.</li>
          <li><strong>Device Inspection:</strong> Thorough hardware diagnostics to identify the root cause accurately.</li>
          <li><strong>Clear Quotation:</strong> Transparent estimate with no hidden costs before any work starts.</li>
          <li><strong>Expert Repair &amp; Setup:</strong> Professional servicing using genuine components and precision tools.</li>
          <li><strong>Quality Testing &amp; Delivery:</strong> Rigorous pre-delivery checks with our warranty guarantee.</li>
        </ol>
      </section>

      <!-- FAQS -->
      <section style="margin-bottom:3.5rem;">
        <span style="font-size:0.75rem; font-weight:bold; color:#066291; text-transform:uppercase; letter-spacing:0.05em;">IT Support FAQ</span>
        <h2 style="font-size:1.75rem; font-weight:bold; color:#0f172a; margin:0.5rem 0 1.5rem 0;">Frequently Asked Questions About Our IT Services</h2>
        ${homeFaqsHtml}
      </section>

      <!-- CONTACT CTA -->
      <section style="padding:2.5rem; background:#0f172a; border-radius:1rem; color:#fff;">
        <h2 style="font-size:1.75rem; font-weight:bold; color:#fff; margin-bottom:0.75rem;">Need Professional Technical Support?</h2>
        <p style="color:#cbd5e1; line-height:1.6; margin-bottom:1.5rem;">Our certified technicians in Hetauda are ready to help with laptop repair, network cabling, CCTV camera installation, and hardware upgrades.</p>
        <p style="color:#cbd5e1; margin-bottom:0.5rem;"><strong>Location:</strong> School Road, Hetauda-4, Makwanpur, Nepal</p>
        <p style="color:#cbd5e1; margin-bottom:1.5rem;"><strong>Phone:</strong> <a href="tel:+9779801944800" style="color:#38bdf8; text-decoration:none;">+977 98019-44800</a> | <strong>Email:</strong> <a href="mailto:techlitegroups@gmail.com" style="color:#38bdf8; text-decoration:none;">techlitegroups@gmail.com</a></p>
        <a href="/contact" style="background:#066291; color:#fff; padding:0.75rem 1.75rem; border-radius:9999px; text-decoration:none; font-weight:bold; display:inline-block;">Contact Us &rarr;</a>
      </section>
    </main>
    ${footerNavHtml}
  </div>`;

let homeHtml = templatePostRaw;
homeHtml = homeHtml.replace('<div id="root"></div>', homeFallbackBody);
const homeSchemaScript = `  <script type="application/ld+json">${JSON.stringify(homeSchema)}</script>\n  </head>`;
homeHtml = homeHtml.replace('</head>', homeSchemaScript);

runAssertions('Homepage (/)', homeHtml, null, 'Your Trusted <span style="color:#066291;">Technology</span> Partner');

fs.writeFileSync(templatePath, homeHtml, 'utf-8');
console.log('✓ Prerendered & validated: Homepage (/) -> dist/index.html');
console.log('✓ Build-time static prerendering completed successfully for ALL 12 routes!');

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
