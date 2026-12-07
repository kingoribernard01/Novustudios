// Shared page layout for Novus Studios static pages.
// Renders head, header/nav, mobile nav, footer, WhatsApp modal.

const NAV_LINKS = `
                <ul class="nav__links">
                    <li><a href="/">Home</a></li>
                    <li><a href="/about/">About</a></li>
                    <li>
                        <button type="button" class="nav__dropdown-toggle" id="servicesDropdownToggle"
                                aria-expanded="false" aria-haspopup="true" aria-controls="servicesDropdown">
                            Services <span class="nav__caret" aria-hidden="true"></span>
                        </button>
                        <ul class="nav__dropdown" id="servicesDropdown">
                            <li><a href="/services/digital-solutions/"><strong>Digital Solutions</strong><span>Web design, development &amp; ecommerce</span></a></li>
                            <li><a href="/services/marketing-customer-acquisition/"><strong>Marketing &amp; Customer Acquisition</strong><span>Visibility that brings customers</span></a></li>
                            <li><a href="/services/business-growth-strategy/"><strong>Business Growth &amp; Strategy</strong><span>Strategy, development &amp; consultation</span></a></li>
                            <li><a href="/services/business-tax-support/"><strong>Business &amp; Tax Support</strong><span>KRA registration &amp; compliance</span></a></li>
                            <li><a href="/services/" class="nav__dropdown-all">View all services →</a></li>
                        </ul>
                    </li>
                    <li><a href="/portfolio/">Portfolio</a></li>
                    <li><a href="/pricing/">Pricing</a></li>
                    <li><a href="/contact/">Contact</a></li>
                </ul>`;

const MOBILE_NAV = `
        <div class="mobile-nav__head">
            <a href="/" class="nav__logo" aria-label="Novus Studios home">
                <img src="/images/logo.png" alt="" width="34" height="34">
                <span>Novus Studios</span>
            </a>
            <button type="button" class="mobile-nav__close" id="mobileNavClose" aria-label="Close menu">&times;</button>
        </div>
        <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about/">About</a></li>
            <li class="mobile-nav__group-label">Services</li>
            <li class="mobile-nav__sub"><a href="/services/">All services</a></li>
            <li class="mobile-nav__sub"><a href="/services/digital-solutions/">Digital Solutions</a></li>
            <li class="mobile-nav__sub"><a href="/services/marketing-customer-acquisition/">Marketing &amp; Customer Acquisition</a></li>
            <li class="mobile-nav__sub"><a href="/services/business-growth-strategy/">Business Growth &amp; Strategy</a></li>
            <li class="mobile-nav__sub"><a href="/services/business-tax-support/">Business &amp; Tax Support</a></li>
            <li><a href="/portfolio/">Portfolio</a></li>
            <li><a href="/pricing/">Pricing</a></li>
            <li><a href="/inquiry/">Make an Inquiry</a></li>
            <li><a href="/consultation/">Consultation</a></li>
            <li><a href="/contact/">Contact</a></li>
        </ul>`;

const FOOTER = `
    <footer class="site-footer">
        <div class="container">
            <div class="footer__grid">
                <div class="footer__brand">
                    <a href="/" class="nav__logo">
                        <img src="/images/logo.png" alt="Novus Studios logo" width="38" height="38">
                        <span>Novus Studios</span>
                    </a>
                    <p>Business growth and digital solutions for companies across Kenya — presence, reach and practical support under one roof.</p>
                </div>
                <div>
                    <h4 class="footer__title">Explore</h4>
                    <ul class="footer__links">
                        <li><a href="/about/">About</a></li>
                        <li><a href="/services/">Services</a></li>
                        <li><a href="/portfolio/">Portfolio</a></li>
                        <li><a href="/pricing/">Pricing</a></li>
                        <li><a href="/consultation/">Consultation</a></li>
                        <li><a href="/inquiry/">Make an Inquiry</a></li>
                        <li><a href="/contact/">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="footer__title">Services</h4>
                    <ul class="footer__links">
                        <li><a href="/services/digital-solutions/">Digital Solutions</a></li>
                        <li><a href="/services/marketing-customer-acquisition/">Marketing &amp; Customer Acquisition</a></li>
                        <li><a href="/services/business-growth-strategy/">Business Growth &amp; Strategy</a></li>
                        <li><a href="/services/business-tax-support/">Business &amp; Tax Support</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="footer__title">Contact</h4>
                    <ul class="footer__contact">
                        <li><a href="mailto:info@novustudios.co.ke">info@novustudios.co.ke</a></li>
                        <li><a href="tel:+254796580516">+254 796 580 516</a></li>
                        <li><a href="https://wa.me/254796580516" target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
                        <li>Nairobi, Kenya</li>
                    </ul>
                </div>
            </div>
            <div class="footer__bottom">
                <span>&copy; <span id="current-year">2026</span> Novus Studios. All rights reserved.</span>
                <span>Think. Build. Grow. · Nairobi, Kenya</span>
            </div>
        </div>
    </footer>`;

const WA_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>`;

const WA_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`;

const WHATSAPP_BLOCK = `
    <a href="https://wa.me/254796580516" class="whatsapp-float" aria-label="Chat with Novus Studios on WhatsApp">
        ${WA_SVG}
    </a>

    <div class="whatsapp-modal" id="whatsappLeadModal" aria-hidden="true">
        <div class="whatsapp-modal__backdrop" data-close-wa-modal></div>
        <div class="whatsapp-modal__card" role="dialog" aria-modal="true" aria-labelledby="whatsappLeadTitle">
            <button type="button" class="whatsapp-modal__close" data-close-wa-modal aria-label="Close">&times;</button>
            <div class="whatsapp-modal__icon" aria-hidden="true">
                ${WA_ICON_SVG}
            </div>
            <h3 id="whatsappLeadTitle">Start a WhatsApp chat</h3>
            <p>Tell us a little about your project. We'll open WhatsApp with your details ready to send.</p>
            <form id="whatsappLeadForm" class="whatsapp-lead-form" novalidate>
                <label for="leadName">Your name <span>*</span>
                    <input type="text" id="leadName" name="lead_name" autocomplete="name" required placeholder="Jane Doe">
                </label>
                <label for="leadEmail">Email address
                    <input type="email" id="leadEmail" name="lead_email" autocomplete="email" placeholder="you@example.com">
                </label>
                <label for="leadPhone">Phone number
                    <input type="tel" id="leadPhone" name="lead_phone" autocomplete="tel" placeholder="+254 700 000 000">
                </label>
                <label for="leadService">I'm interested in
                    <select id="leadService" name="lead_service">
                        <option value="">Select a service</option>
                        <option value="Digital Solutions">Digital Solutions</option>
                        <option value="Marketing & Customer Acquisition">Marketing &amp; Customer Acquisition</option>
                        <option value="Business Growth & Strategy">Business Growth &amp; Strategy</option>
                        <option value="Business & Tax Support">Business &amp; Tax Support</option>
                        <option value="Strategic Consultation">Strategic Consultation</option>
                        <option value="Other">Other</option>
                    </select>
                </label>
                <label for="leadServiceOther" id="leadServiceOtherField" hidden>Please specify
                    <input type="text" id="leadServiceOther" name="lead_service_other" placeholder="e.g. Social media management">
                </label>
                <label for="leadMessage">Project details
                    <textarea id="leadMessage" name="lead_message" rows="3" placeholder="Tell us what you need help with"></textarea>
                </label>
                <p class="whatsapp-lead-error" id="whatsappLeadError" role="alert"></p>
                <button type="submit" class="whatsapp-lead-submit">Continue to WhatsApp</button>
                <p class="whatsapp-lead-note">Your details will be included in the WhatsApp message.</p>
            </form>
        </div>
    </div>`;

const OG_IMAGE = 'https://novustudios.co.ke/images/working-business-women.jpg';

/**
 * @param {object} opts
 * @param {string} opts.title       - <title> and og:title
 * @param {string} opts.description - meta description
 * @param {string} opts.path        - canonical path e.g. "/about/"
 * @param {string} opts.content     - inner HTML of <main>
 * @param {string} [opts.extraHead] - extra head markup
 * @param {Array<object>} [opts.schema] - JSON-LD objects to inject as structured data
 */
// Rewrite root-absolute hrefs/srcs to relative paths so pages also work
// when opened directly from the filesystem (file://), not just via a server.
function relativize(html, pagePath) {
    const depth = pagePath.split('/').filter(Boolean).length;
    const prefix = depth === 0 ? '' : '../'.repeat(depth);
    return html
        .replace(/href="\/"/g, `href="${prefix}index.html"`)
        .replace(/(href|src)="\/([^"]+?)\/\?([^"]*)"/g, (m, attr, p, q) => `${attr}="${prefix}${p}/index.html?${q}"`)
        .replace(/(href|src)="\/([^"]+?)\/"/g, (m, attr, p) => `${attr}="${prefix}${p}/index.html"`)
        .replace(/(href|src)="\/([^"]+)"/g, (m, attr, p) => `${attr}="${prefix}${p}"`);
}

export function renderPage({ title, description, path, content, extraHead = '', schema = [] }) {
    const url = `https://novustudios.co.ke${path}`;
    const schemaMarkup = schema.length
        ? `\n    <script type="application/ld+json">\n    ${JSON.stringify(schema.length === 1 ? schema[0] : schema, null, 2)}\n    </script>`
        : '';
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>${title}</title>
    <meta name="description" content="${description}">
    <meta name="author" content="Novus Studios">
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
    <meta name="theme-color" content="#161616">
    <link rel="canonical" href="${url}">
    <link rel="icon" type="image/png" href="/images/logo.png">
    <link rel="apple-touch-icon" href="/images/logo.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <meta property="og:site_name" content="Novus Studios">
    <meta property="og:locale" content="en_KE">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${OG_IMAGE}">
    <meta property="og:image:width" content="640">
    <meta property="og:image:height" content="448">
    <meta property="og:image:alt" content="Novus Studios — business growth and digital solutions in Kenya">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${description}">
    <meta name="twitter:image" content="${OG_IMAGE}">
    <meta name="geo.region" content="KE-30">
    <meta name="geo.placename" content="Nairobi, Kenya">
    <meta property="place:location:latitude" content="-1.2921">
    <meta property="place:location:longitude" content="36.8219">
    <link rel="alternate" hreflang="en-KE" href="${url}">
    <link rel="alternate" hreflang="x-default" href="${url}">
    <link rel="stylesheet" href="/css/main.css?v=5">
    ${extraHead}${schemaMarkup}
    <script>window.va = window.vaq || [];</script>
    <script defer src="/_vercel/insights/script.js"></script>
</head>
<body>

    <a href="#main" class="skip-link">Skip to main content</a>

    <header class="site-header">
        <div class="container">
            <nav class="nav" aria-label="Main navigation">
                <a href="/" class="nav__logo" aria-label="Novus Studios home">
                    <img src="/images/logo.png" alt="Novus Studios logo" width="38" height="38">
                    <span>Novus Studios</span>
                </a>${NAV_LINKS}
                <a href="/contact/" class="btn btn--primary nav__cta">Let's Talk</a>
                <button type="button" class="nav__toggle" aria-expanded="false" aria-controls="mobileNav" aria-label="Open menu">
                    <span></span><span></span><span></span>
                </button>
            </nav>
        </div>
    </header>

    <nav class="mobile-nav" id="mobileNav" aria-label="Mobile navigation">${MOBILE_NAV}
        <a href="/contact/" class="btn btn--primary mobile-nav__cta">Let's Talk</a>
    </nav>

    <main id="main">
${content}
    </main>
${FOOTER}
${WHATSAPP_BLOCK}

    <script src="/js/main.js?v=5" defer></script>
</body>
</html>
`;
    return relativize(html, path);
}

export function breadcrumb(items) {
    const parts = items.map((item, i) => {
        const last = i === items.length - 1;
        return last
            ? `<span aria-current="page">${item.label}</span>`
            : `<a href="${item.href}">${item.label}</a><span>/</span>`;
    });
    return `<nav class="breadcrumbs" aria-label="Breadcrumb">${parts.join('')}</nav>`;
}
