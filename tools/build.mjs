// Generates the inner pages for the Novus Studios static site.
// Run: node tools/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderPage, breadcrumb } from './layout.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function page(relPath, opts) {
    const file = join(root, relPath, 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, renderPage(opts), 'utf8');
    console.log('wrote', relPath + '/index.html');
}

const ctaRow = (primary, secondary = '') => `
                <p style="margin-top: var(--space-lg);">
                    <a href="${primary.href}" class="btn btn--primary">${primary.label}</a>${secondary ? `
                    <a href="${secondary.href}" class="btn btn--outline" style="margin-left: var(--space-sm);">${secondary.label}</a>` : ''}
                </p>`;

/* ============================ Structured data helpers ============================ */

const SITE = 'https://novustudios.co.ke';
const ORG = { '@id': SITE };

const webPageLd = ({ name, description, path, type = 'WebPage' }) => ({
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${SITE}${path}#webpage`,
    url: `${SITE}${path}`,
    name,
    description,
    inLanguage: 'en-KE',
    isPartOf: { '@id': `${SITE}/#website` },
});

const crumbLd = (items) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: it.label,
        ...(it.href ? { item: `${SITE}${it.href}` } : {}),
    })),
});

const serviceLd = ({ name, description, path, serviceType }) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE}${path}#service`,
    name,
    description,
    serviceType,
    url: `${SITE}${path}`,
    provider: { '@type': 'ProfessionalService', '@id': SITE, name: 'Novus Studios', url: SITE },
    areaServed: [
        { '@type': 'Country', name: 'Kenya' },
        { '@type': 'City', name: 'Nairobi' },
    ],
});

const faqLd = (qas) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: qas.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
    })),
});

/* ============================ ABOUT ============================ */

page('about', {
    title: 'About Novus Studios | Business Growth & Digital Solutions in Kenya',
    description: 'Novus Studios brings together digital solutions, marketing, strategy and business support to help Kenyan businesses move forward with clarity.',
    path: '/about/',
    schema: [
        webPageLd({ name: 'About Novus Studios', description: 'Learn about Novus Studios — a Nairobi-based business growth and digital solutions partner connecting digital craft with practical business support.', path: '/about/', type: 'AboutPage' }),
        crumbLd([{ label: 'Home', href: '/' }, { label: 'About' }]),
    ],
    content: `
        <section class="page-hero">
            <div class="container">
                ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'About' }])}
                <span class="eyebrow">About Novus Studios</span>
                <h1>A More Considered Approach to Business Growth.</h1>
                <p>Novus Studios brings together digital solutions, marketing, strategic thinking and practical business support to help businesses move forward with greater clarity and confidence.</p>
                ${ctaRow({ href: '/services/', label: 'Explore Our Services' })}
            </div>
        </section>

        <section class="section section--white">
            <div class="container">
                <div class="split">
                    <div class="prose reveal">
                        <span class="eyebrow">Our approach</span>
                        <h2>More Than a Service Provider.</h2>
                        <p>Businesses rarely need one isolated service. A website may need to be supported by visibility, customer acquisition, operational clarity or business guidance — and most providers only solve the piece in front of them.</p>
                        <p>Novus brings complementary capabilities together under one roof, while tailoring every engagement to the client's actual needs. The goal is not to sell more services; it is to make sure the services chosen are the right ones.</p>
                        <p><a href="/services/" style="color: var(--color-champagne); font-weight: 700;">See how the four divisions work together →</a></p>
                    </div>
                    <div class="reveal">
                        <div class="intro__media">
                            <img src="../images/marketing-strategy-women.jpg"
                                 alt="Novus Studios team planning business growth strategy with clients"
                                 loading="lazy">
                        </div>
                        <p style="margin-top: var(--space-sm); font-size: var(--text-sm); color: var(--color-grey);">
                            Strategy before execution — the Novus way of working.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <section class="section section--stone">
            <div class="container">
                <div class="section-head reveal">
                    <span class="eyebrow">What we believe</span>
                    <h2>Good Work Starts With Understanding.</h2>
                </div>
                <div class="card-grid card-grid--2 reveal">
                    <div class="card">
                        <span class="card__index">01</span>
                        <h3>Understand before recommending</h3>
                        <p>We ask questions before we propose solutions. The right answer depends on context we cannot guess.</p>
                    </div>
                    <div class="card">
                        <span class="card__index">02</span>
                        <h3>Focus on useful outcomes</h3>
                        <p>Work should change something real for the business — not just look impressive in a portfolio.</p>
                    </div>
                    <div class="card">
                        <span class="card__index">03</span>
                        <h3>Communicate clearly</h3>
                        <p>Straightforward language, honest timelines and no jargon designed to confuse or impress.</p>
                    </div>
                    <div class="card">
                        <span class="card__index">04</span>
                        <h3>Build for long-term usefulness</h3>
                        <p>We favour solutions a client can actually own, maintain and grow with.</p>
                    </div>
                </div>
            </div>
        </section>

        <section class="section section--white">
            <div class="container">
                <div class="section-head reveal">
                    <span class="eyebrow">What we do</span>
                    <h2>Four Areas. One Clear Purpose.</h2>
                </div>
                <div class="division-grid">
                    <a href="/services/digital-solutions/" class="division-card reveal">
                        <span class="division-card__num">01</span>
                        <h3>Digital Solutions</h3>
                        <p>A credible, useful digital presence — websites, brand identity, visibility and platforms.</p>
                        <span class="division-card__link">Explore division</span>
                    </a>
                    <a href="/services/marketing-customer-acquisition/" class="division-card reveal">
                        <span class="division-card__num">02</span>
                        <h3>Marketing &amp; Customer Acquisition</h3>
                        <p>Thoughtful content, campaigns and acquisition activity that reaches the right people.</p>
                        <span class="division-card__link">Explore division</span>
                    </a>
                    <a href="/services/business-growth-strategy/" class="division-card reveal">
                        <span class="division-card__num">03</span>
                        <h3>Business Growth &amp; Strategy</h3>
                        <p>Better-informed decisions, identified opportunities and practical growth strategies.</p>
                        <span class="division-card__link">Explore division</span>
                    </a>
                    <a href="/services/business-tax-support/" class="division-card reveal">
                        <span class="division-card__num">04</span>
                        <h3>Business &amp; Tax Support</h3>
                        <p>Practical assistance with KRA processes, tax filing and business administration.</p>
                        <span class="division-card__link">Explore division</span>
                    </a>
                </div>
            </div>
        </section>

        <section class="section section--stone">
            <div class="container">
                <div class="founder reveal">
                    <div class="founder__portrait" aria-hidden="true">BK</div>
                    <div>
                        <span class="eyebrow">Founder &amp; CEO</span>
                        <h2 class="founder__name">A Note From Our Founder.</h2>
                        <p class="founder__role">Bernard Kingori — Founder &amp; CEO</p>
                        <p style="color: var(--color-slate);">
                            Bernard Kingori founded Novus Studios around a practical belief: businesses need more
                            than isolated services; they need thoughtful solutions that address real challenges and
                            create room for growth. With a strong interest in identifying gaps, connecting ideas and
                            turning opportunities into practical action, he leads Novus with an emphasis on
                            understanding each business before recommending a way forward.
                        </p>
                        <p style="color: var(--color-slate); margin-top: var(--space-sm);">
                            His approach is grounded in curiosity, practical thinking, clear communication and a
                            focus on solutions that serve the business — not simply the brief.
                        </p>
                        <p class="founder__signature">Think. Build. Grow.</p>
                        <!-- TODO: replace initials placeholder with genuine founder photograph when available -->
                        ${ctaRow({ href: '/inquiry/', label: 'Start a Conversation' })}
                    </div>
                </div>
            </div>
        </section>

        <section class="section section--charcoal final-cta">
            <div class="container">
                <span class="eyebrow reveal" style="justify-content:center;">Get started</span>
                <h2 class="reveal">Let's Talk About What Your Business Needs Next.</h2>
                <p class="reveal">Tell us where you are, what you are working towards and where you need support. We will help you identify a sensible next step.</p>
                <div class="hero__actions reveal" style="justify-content:center;">
                    <a href="/inquiry/" class="btn btn--accent">Make an Inquiry</a>
                    <a href="/contact/" class="btn btn--light">Contact Us</a>
                </div>
            </div>
        </section>
`,
});

/* ============================ SERVICES OVERVIEW ============================ */

const divisionCapabilityLists = {
    digital: ['Website design &amp; development', 'Website management &amp; maintenance', 'Search engine optimisation', 'Branding &amp; digital identity', 'Landing pages &amp; digital platforms'],
    marketing: ['Digital marketing', 'Lead generation', 'Content strategy', 'Online advertising &amp; campaign management'],
    growth: ['Business growth strategy', 'Strategic consultations', 'Business development', 'Market &amp; opportunity identification', 'Customer acquisition &amp; retention strategy'],
    tax: ['KRA registration &amp; related support', 'Tax filing assistance', 'Tax compliance support', 'Business registration &amp; administrative assistance', 'General business support'],
};

function divisionCard(num, name, desc, slug, list) {
    return `
                    <div class="division-card reveal">
                        <span class="division-card__num">${num}</span>
                        <h3>${name}</h3>
                        <p>${desc}</p>
                        <ul style="margin: var(--space-sm) 0 var(--space-md);">
                            ${list.map(s => `<li style="font-size: var(--text-xs); color: var(--color-slate); padding: 0.2rem 0 0.2rem 1rem; position: relative;"><span style="position:absolute;left:0;color:var(--color-champagne);">—</span>${s}</li>`).join('')}
                        </ul>
                        <a href="/services/${slug}/" class="division-card__link" style="margin-top: 0;">Explore this division</a>
                    </div>`;
}

page('services', {
    title: 'Services | Business Growth & Digital Solutions in Kenya',
    description: 'Novus Studios services: digital solutions, marketing & customer acquisition, business growth & strategy, and business & tax support for companies in Kenya.',
    path: '/services/',
    schema: [
        webPageLd({ name: 'Novus Studios Services', description: 'Four service divisions — Digital Solutions, Marketing & Customer Acquisition, Business Growth & Strategy, and Business & Tax Support.', path: '/services/' }),
        crumbLd([{ label: 'Home', href: '/' }, { label: 'Services' }]),
        faqLd([
            ['How do I choose between the four divisions?', 'You usually do not have to. Tell us the business problem and we will recommend the right division — or combination — and say so honestly if a single focused service is enough.'],
            ['How long does a project take?', 'It depends on scope. After the initial conversation we confirm a realistic timeline in the written proposal before any work begins.'],
            ['How do quotes and payments work?', 'You receive a clear proposal covering deliverables, exclusions, timeline, fees and terms. Work begins after approval and agreed initial requirements are met.'],
            ['Where do I start?', 'Make an inquiry or book a consultation. A short conversation is usually enough to identify the sensible next step.'],
        ]),
    ],
    content: `
        <section class="page-hero">
            <div class="container">
                ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Services' }])}
                <span class="eyebrow">What we do</span>
                <h1>The Right Support for Every Stage of Business.</h1>
                <p>From building a strong digital presence to reaching customers, making strategic decisions and handling essential business requirements, Novus brings practical capabilities together under one roof.</p>
                ${ctaRow({ href: '/inquiry/', label: 'Discuss Your Needs' })}
            </div>
        </section>

        <section class="section section--stone">
            <div class="container">
                <div class="division-grid">
                    ${divisionCard('01', 'Digital Solutions', 'Build a credible, useful and effective digital presence — from your website and brand identity to visibility, maintenance and digital platforms.', 'digital-solutions', divisionCapabilityLists.digital)}
                    ${divisionCard('02', 'Marketing &amp; Customer Acquisition', 'Help the right people discover your business through thoughtful content, digital campaigns and customer-acquisition activity.', 'marketing-customer-acquisition', divisionCapabilityLists.marketing)}
                    ${divisionCard('03', 'Business Growth &amp; Strategy', 'Make more informed business decisions, identify opportunities and develop practical strategies for sustainable progress.', 'business-growth-strategy', divisionCapabilityLists.growth)}
                    ${divisionCard('04', 'Business &amp; Tax Support', 'Get practical assistance with KRA-related processes, tax filing support and selected business administration, with clear guidance on scope and next steps.', 'business-tax-support', divisionCapabilityLists.tax)}
                </div>
            </div>
        </section>

        <section class="section section--white">
            <div class="container">
                <div class="section-head reveal">
                    <span class="eyebrow">How we work</span>
                    <h2>A Clear Process. From First Conversation to Delivery.</h2>
                    <p>Every engagement follows the same honest sequence — understand first, agree the scope, then deliver.</p>
                </div>
                <div class="process reveal">
                    <div class="process__step"><h3>Initial Conversation</h3><p>You share the broad need or question.</p></div>
                    <div class="process__step"><h3>Understanding</h3><p>We learn the business, audience and goals.</p></div>
                    <div class="process__step"><h3>Assessment</h3><p>We identify the right approach and scope.</p></div>
                    <div class="process__step"><h3>Proposal</h3><p>Clear deliverables, timeline and fees.</p></div>
                    <div class="process__step"><h3>Execution</h3><p>Collaborative work with checkpoints.</p></div>
                    <div class="process__step"><h3>Delivery</h3><p>Handover plus agreed ongoing support.</p></div>
                </div>
            </div>
        </section>

        <section class="section section--stone">
            <div class="container">
                <div class="prose reveal">
                    <h2>Why a joined-up partner matters</h2>
                    <p>When digital, marketing, strategy and compliance sit under one roof, recommendations stay consistent. We can see how a website affects lead quality, how a compliance gap affects growth plans, and when the honest answer is a smaller engagement — not a bigger invoice.</p>
                </div>
                <div class="faq reveal" style="margin-top: var(--space-lg);">
                    <details class="faq__item">
                        <summary>How do I choose between the four divisions?</summary>
                        <p>You usually do not have to. Tell us the business problem and we will recommend the right division — or combination — and say so honestly if a single focused service is enough.</p>
                    </details>
                    <details class="faq__item">
                        <summary>How long does a project take?</summary>
                        <p>It depends on scope. After the initial conversation we confirm a realistic timeline in the written proposal before any work begins.</p>
                    </details>
                    <details class="faq__item">
                        <summary>How do quotes and payments work?</summary>
                        <p>You receive a clear proposal covering deliverables, exclusions, timeline, fees and terms. Work begins after approval and agreed initial requirements are met.</p>
                    </details>
                    <details class="faq__item">
                        <summary>Where do I start?</summary>
                        <p>Make an inquiry or book a consultation. A short conversation is usually enough to identify the sensible next step.</p>
                    </details>
                </div>
            </div>
        </section>

        <section class="section section--charcoal final-cta">
            <div class="container">
                <span class="eyebrow reveal" style="justify-content:center;">Not sure where to start?</span>
                <h2 class="reveal" style="font-size: var(--text-3xl);">Tell Us What You Need Help With.</h2>
                <p class="reveal">We will help you identify a sensible next step — no obligation.</p>
                <div class="hero__actions reveal" style="justify-content:center;">
                    <a href="/inquiry/" class="btn btn--accent">Make an Inquiry</a>
                </div>
            </div>
        </section>
`,
});

/* ============================ DIVISION PAGES ============================ */

function divisionProcess(title, steps) {
    return `
        <section class="section section--stone">
            <div class="container">
                <div class="section-head reveal">
                    <span class="eyebrow">How it works</span>
                    <h2>${title}</h2>
                </div>
                <ol class="steps reveal">
                    ${steps.map(([h, p]) => `<li><div><strong>${h}</strong><span>${p}</span></div></li>`).join('')}
                </ol>
            </div>
        </section>`;
}

function divisionCta(primary, secondary = null, related = []) {
    return `
        <section class="section section--white">
            <div class="container">
                <div class="prose reveal" style="margin: 0 auto; text-align: center;">
                    <h2>Ready to talk?</h2>
                    ${ctaRow(primary, secondary)}
                    ${related.length ? `<p style="margin-top: var(--space-md); font-size: var(--text-sm); color: var(--color-grey);">Also explore: ${related.map(r => `<a href="${r.href}" style="color: var(--color-champagne); font-weight: 700;">${r.label}</a>`).join(' · ')}</p>` : ''}
                </div>
            </div>
        </section>`;
}

/* ---- Digital Solutions ---- */

page('services/digital-solutions', {
    title: 'Digital Solutions | Web Design, Development & Ecommerce in Kenya',
    description: 'Novus Studios digital solutions: web design, development, ecommerce, redesign, SEO, branding, landing pages and website management for Kenyan businesses.',
    path: '/services/digital-solutions/',
    schema: [
        serviceLd({ name: 'Digital Solutions', description: 'Web design, development, ecommerce, website redesign, SEO, branding, landing pages, website management and maintenance for Kenyan businesses.', path: '/services/digital-solutions/', serviceType: 'Web design, development and ecommerce' }),
        crumbLd([{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: 'Digital Solutions' }]),
    ],
    content: `
        <section class="page-hero page-hero--charcoal">
            <div class="container">
                ${breadcrumb([
                    { label: 'Home', href: '/' },
                    { label: 'Services', href: '/services/' },
                    { label: 'Digital Solutions' },
                ])}
                <span class="eyebrow">Service division 01</span>
                <h1>Digital Foundations Built Around Your Business.</h1>
                <p>We design and develop digital experiences that help businesses present themselves professionally, communicate clearly and make it easier for customers to take action.</p>
            </div>
        </section>

        <section class="section section--white">
            <div class="container">
                <div class="split">
                    <div class="prose reveal">
                        <h2>What this division covers</h2>
                        <ul class="checks">
                            <li><strong>Website design &amp; development</strong> — discovery, information architecture, visual design, responsive implementation, content integration, testing, launch and handover.</li>
                            <li><strong>Website management &amp; maintenance</strong> — agreed updates, content changes, routine checks, backups and security practices where supported, troubleshooting and ongoing care. What is included is stated clearly in each arrangement.</li>
                            <li><strong>Search engine optimisation (SEO)</strong> — technical and on-page review, keyword and page-intent planning, metadata, headings, internal linking, local SEO foundations and structured data where appropriate. We never guarantee rankings.</li>
                            <li><strong>Branding &amp; digital identity</strong> — visual direction and digital brand assets within the agreed scope. We do not imply a full brand strategy or extensive identity system unless it is included in the project.</li>
                            <li><strong>Landing pages &amp; digital platforms</strong> — focused conversion pages, campaign pages, forms, integrations and fit-for-purpose platform experiences.</li>
                        </ul>
                    </div>
                    <div class="reveal">
                        <div class="card" style="margin-bottom: var(--space-md);">
                            <h3>Your part in it</h3>
                            <p>Timely content, brand assets, feedback and access to existing accounts produce the best outcomes. We handle the technical work; you bring the business knowledge.</p>
                        </div>
                        <div class="card">
                            <h3>Related</h3>
                            <p>See our <a href="/pricing/" style="color: var(--color-champagne); font-weight: 700;">website packages</a> for structured starting points, or browse the <a href="/portfolio/" style="color: var(--color-champagne); font-weight: 700;">portfolio</a> for examples of the work.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
${divisionProcess('The Digital Solutions delivery process', [
    ['Initial discussion', 'We establish the business, audience, purpose and desired action.'],
    ['Discovery & requirements', 'Content, brand assets, functionality, references, access requirements and constraints.'],
    ['Scope & proposal', 'Deliverables, exclusions, timeline, dependencies, investment and approval process — confirmed before build work begins.'],
    ['Structure & design', 'Sitemap and page structure, wireframe direction and visual design for your approval.'],
    ['Build & content integration', 'Responsive pages and agreed features, with your supplied and approved content.'],
    ['Review, testing & refinement', 'Devices, browsers, links, forms, performance basics, accessibility and agreed SEO setup.'],
    ['Launch & handover', 'Deployment, agreed access and source code, handover notes or training, and clear ongoing-support terms.'],
])}
${divisionCta(
    { href: '/inquiry/?type=quote&division=digital-solutions', label: 'Request a Digital Solutions Quote' },
    { href: '/pricing/', label: 'View Website Packages' },
    [
        { href: '/services/marketing-customer-acquisition/', label: 'Marketing & Customer Acquisition' },
        { href: '/services/business-growth-strategy/', label: 'Business Growth & Strategy' },
        { href: '/services/business-tax-support/', label: 'Business & Tax Support' },
    ]
)}
`,
});

/* ---- Marketing & Customer Acquisition ---- */

page('services/marketing-customer-acquisition', {
    title: 'Marketing & Customer Acquisition | Novus Studios Kenya',
    description: 'Novus Studios marketing and customer acquisition: digital marketing, lead generation, content strategy and campaign management for Kenyan businesses.',
    path: '/services/marketing-customer-acquisition/',
    schema: [
        serviceLd({ name: 'Marketing & Customer Acquisition', description: 'Digital marketing, lead generation, content strategy and online advertising campaign management for Kenyan businesses.', path: '/services/marketing-customer-acquisition/', serviceType: 'Marketing and customer acquisition' }),
        crumbLd([{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: 'Marketing & Customer Acquisition' }]),
    ],
    content: `
        <section class="page-hero page-hero--charcoal">
            <div class="container">
                ${breadcrumb([
                    { label: 'Home', href: '/' },
                    { label: 'Services', href: '/services/' },
                    { label: 'Marketing & Customer Acquisition' },
                ])}
                <span class="eyebrow">Service division 02</span>
                <h1>Help the Right Customers Find You.</h1>
                <p>We help businesses plan and execute digital marketing activity that communicates value, reaches relevant audiences and supports customer acquisition.</p>
            </div>
        </section>

        <section class="section section--white">
            <div class="container">
                <div class="split">
                    <div class="prose reveal">
                        <h2>What this division covers</h2>
                        <ul class="checks">
                            <li><strong>Digital marketing</strong> — channel planning and coordinated online activity based on objectives, audience and budget.</li>
                            <li><strong>Lead generation</strong> — campaign and funnel planning, enquiry capture mechanisms, landing pages and lead-handling recommendations. We do not promise a fixed number of leads.</li>
                            <li><strong>Content strategy</strong> — audience, message, themes, content calendar and formats. Production volume and publishing frequency are scoped per engagement.</li>
                            <li><strong>Online advertising &amp; campaign management</strong> — campaign setup, audience and creative direction, budget monitoring, optimisation and reporting. Advertising spend is separate from Novus fees unless explicitly stated.</li>
                        </ul>
                        <!-- TODO: confirm with client which marketing services are currently active offerings -->
                    </div>
                    <div class="reveal">
                        <div class="callout">
                            <p><strong>Possible additional costs:</strong> advertising spend, photography or video production, influencer fees and third-party software subscriptions may apply and are always confirmed before they are incurred.</p>
                        </div>
                        <div class="card" style="margin-top: var(--space-md);">
                            <h3>Honest measurement</h3>
                            <p>We report on agreed metrics in plain language — including what the numbers cannot tell us. We do not publish invented results.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
${divisionProcess('The marketing delivery process', [
    ['Marketing discovery', 'We understand the offer, target audience, current channels, competitors and business goals.'],
    ['Audit & opportunity review', 'Existing digital presence, messaging, campaign history and the enquiry journey — where access is provided.'],
    ['Strategy & scope', 'Agreed channels, objectives, deliverables, budget assumptions, responsibilities and measurement.'],
    ['Campaign & content preparation', 'Messaging, content plan, creative requirements, landing-page needs and tracking plan.'],
    ['Approval & launch', 'Nothing is published or spend committed without your approval.'],
    ['Monitoring & optimisation', 'Agreed metrics reviewed, scoped adjustments made, issues flagged early.'],
    ['Reporting & next steps', 'Activity, observations, limitations and recommended actions explained plainly.'],
])}
${divisionCta(
    { href: '/inquiry/?type=inquiry&division=marketing-customer-acquisition', label: 'Discuss Your Marketing Needs' },
    null,
    [
        { href: '/services/digital-solutions/', label: 'Digital Solutions' },
        { href: '/services/business-growth-strategy/', label: 'Business Growth & Strategy' },
        { href: '/services/business-tax-support/', label: 'Business & Tax Support' },
    ]
)}
`,
});

/* ---- Business Growth & Strategy ---- */

page('services/business-growth-strategy', {
    title: 'Business Growth & Strategy | Novus Studios Kenya',
    description: 'Novus Studios business growth and strategy: growth planning, strategic consultations, business development and market identification for Kenyan businesses.',
    path: '/services/business-growth-strategy/',
    schema: [
        serviceLd({ name: 'Business Growth & Strategy', description: 'Growth planning, strategic consultations, business development, market and opportunity identification for Kenyan businesses.', path: '/services/business-growth-strategy/', serviceType: 'Business growth strategy and consultation' }),
        crumbLd([{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: 'Business Growth & Strategy' }]),
    ],
    content: `
        <section class="page-hero page-hero--charcoal">
            <div class="container">
                ${breadcrumb([
                    { label: 'Home', href: '/' },
                    { label: 'Services', href: '/services/' },
                    { label: 'Business Growth & Strategy' },
                ])}
                <span class="eyebrow">Service division 03</span>
                <h1>Clarity for Your Next Business Move.</h1>
                <p>Practical strategic support for business owners who need to assess challenges, identify opportunities and make better-informed decisions.</p>
            </div>
        </section>

        <section class="section section--white">
            <div class="container">
                <div class="split">
                    <div class="prose reveal">
                        <h2>What this division covers</h2>
                        <ul class="checks">
                            <li><strong>Business growth strategy</strong> — review of current position, goals, constraints and potential growth paths, with prioritised recommendations.</li>
                            <li><strong>Strategic consultations</strong> — structured sessions for a defined business challenge or opportunity. Duration, preparation and deliverables are confirmed when you book.</li>
                            <li><strong>Business development</strong> — partnership thinking, commercial opportunities, proposition refinement and routes to market, within the agreed engagement.</li>
                            <li><strong>Market &amp; opportunity identification</strong> — desk research, market mapping and opportunity assessment where suitable data is available. We are transparent about assumptions and research limitations.</li>
                            <li><strong>Customer acquisition &amp; retention strategy</strong> — assessment of the customer journey, acquisition channels, follow-up, retention and experience opportunities.</li>
                        </ul>
                    </div>
                    <div class="reveal">
                        <div class="callout">
                            <p><strong>What we do not promise:</strong> guaranteed growth, investment returns, funding or commercial outcomes. Strategy improves the quality of decisions — execution still determines results.</p>
                        </div>
                        <div class="card" style="margin-top: var(--space-md);">
                            <h3>Good inputs make better sessions</h3>
                            <p>Your current position, the decision on the table, what you have already tried, and what a good outcome would look like.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
${divisionProcess('The strategy engagement process', [
    ['Inquiry & fit check', 'We identify the question you actually need help answering.'],
    ['Context gathering', 'Background, goals, current activity and relevant materials.'],
    ['Assessment', 'Constraints, gaps, options and assumptions laid out honestly.'],
    ['Strategy session or analysis', 'The issue worked through with practical recommendations.'],
    ['Action plan', 'Prioritised next steps, owners, dependencies and measures of progress.'],
    ['Follow-up', 'Progress review or further support where separately agreed.'],
])}
${divisionCta(
    { href: '/inquiry/?type=consultation&division=business-growth-strategy', label: 'Book a Strategy Consultation' },
    null,
    [
        { href: '/services/digital-solutions/', label: 'Digital Solutions' },
        { href: '/services/marketing-customer-acquisition/', label: 'Marketing & Customer Acquisition' },
        { href: '/services/business-tax-support/', label: 'Business & Tax Support' },
    ]
)}
`,
});

/* ---- Business & Tax Support ---- */

page('services/business-tax-support', {
    title: 'Business & Tax Support | KRA Registration & Compliance Kenya',
    description: 'Novus Studios business and tax support: KRA registration, tax filing assistance and compliance support for Kenyan businesses — consultation-first.',
    path: '/services/business-tax-support/',
    schema: [
        serviceLd({ name: 'Business & Tax Support', description: 'KRA registration, tax filing assistance and compliance support for businesses in Kenya — clear scope, consultation-first.', path: '/services/business-tax-support/', serviceType: 'Business registration and tax compliance support' }),
        crumbLd([{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: 'Business & Tax Support' }]),
    ],
    content: `
        <section class="page-hero page-hero--charcoal">
            <div class="container">
                ${breadcrumb([
                    { label: 'Home', href: '/' },
                    { label: 'Services', href: '/services/' },
                    { label: 'Business & Tax Support' },
                ])}
                <span class="eyebrow">Service division 04</span>
                <h1>Practical Support for Essential Business Requirements.</h1>
                <p>Get help navigating selected KRA, tax-filing and business-administration processes, with clear communication about the information required, the scope of assistance and the next steps.</p>
            </div>
        </section>

        <section class="section section--white">
            <div class="container">
                <div class="split">
                    <div class="prose reveal">
                        <h2>What this division covers</h2>
                        <ul class="checks">
                            <li><strong>KRA registration &amp; related support</strong> — assistance understanding and navigating relevant registration steps, information requirements and application processes.</li>
                            <li><strong>Tax filing assistance</strong> — support for individuals and businesses preparing information and navigating relevant filing processes, subject to your circumstances and applicable requirements.</li>
                            <li><strong>Tax compliance support</strong> — help understanding compliance requirements, identifying outstanding information or actions and determining appropriate next steps.</li>
                            <li><strong>Business registration &amp; administrative assistance</strong> — assistance with selected processes where offered and where the relevant authority permits it.</li>
                            <li><strong>General business support</strong> — practical administrative guidance within the defined scope of the engagement.</li>
                        </ul>

                        <div class="callout">
                            <p><strong>Important:</strong> Novus Studios provides assistance and support — we are not a tax authority, law firm or licensed professional unless relevant credentials are verified. We do not promise approvals, refunds, waived penalties, tax outcomes or guaranteed compliance. Where a matter requires a qualified tax agent, accountant or advocate, we will explain the referral arrangement transparently.</p>
                        </div>
                        <p>We are not affiliated with or endorsed by the Kenya Revenue Authority or any government body. KRA processes happen on KRA systems under KRA rules.</p>
                    </div>
                    <div class="reveal">
                        <div class="card" style="margin-bottom: var(--space-md);">
                            <h3>Security note</h3>
                            <p>Please do not send passwords, KRA login credentials, PINs, one-time codes or bank details through any web form. If supporting documents are needed, we agree a secure method after your inquiry is assessed.</p>
                        </div>
                        <div class="card">
                            <h3>What we need from you</h3>
                            <p>Only the information required to understand the issue — confirmed with you before work begins, along with fees and expected process.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
${divisionProcess('The Business & Tax Support process', [
    ['Book an inquiry or consultation', 'You select the specific KRA, tax or administrative issue.'],
    ['Initial information review', 'We request only what is needed to understand the issue — never credentials through a web form.'],
    ['Scope & eligibility check', 'We confirm whether Novus can assist directly, whether specialist support is required, and what is included.'],
    ['Requirements & quotation', 'Documents, your responsibilities, fees and expected process explained before work begins.'],
    ['Authorisation & preparation', 'Explicit approval and required information through an appropriate secure channel.'],
    ['Assistance & progress updates', 'The agreed process supported, with missing information or external dependencies communicated.'],
    ['Completion & next steps', 'What was completed explained, confirmations or records provided where available, and future obligations outlined.'],
])}
${divisionCta(
    { href: '/inquiry/?type=consultation&division=business-tax-support', label: 'Book a Business & Tax Consultation' },
    { href: '/inquiry/?type=inquiry&division=business-tax-support', label: 'Make a Business & Tax Inquiry' },
    [
        { href: '/services/digital-solutions/', label: 'Digital Solutions' },
        { href: '/services/marketing-customer-acquisition/', label: 'Marketing & Customer Acquisition' },
        { href: '/services/business-growth-strategy/', label: 'Business Growth & Strategy' },
    ]
)}
`,
});

/* ============================ PRICING ============================ */

const packageCard = (index, name, tagline, items, featured, cta) => `
                    <div class="package-card ${featured ? 'package-card--featured' : ''} reveal">
                        <div class="package-card__top">
                            <span class="package-card__index">${index}</span>
                            ${featured ? '<span class="package-card__badge">Most popular</span>' : ''}
                        </div>
                        <h3 class="package-card__name">${name}</h3>
                        <p class="package-card__tagline">${tagline}</p>
                        <ul>
                            ${items.map(i => `<li>${i}</li>`).join('')}
                        </ul>
                        <p class="package-card__note">Final scope, timeline and investment confirmed in your written quotation.</p>
                        <a href="${cta.href}" class="btn ${featured ? 'btn--accent' : 'btn--primary'}">${cta.label}</a>
                    </div>`;

page('pricing', {
    title: 'Website Packages | Novus Studios Kenya',
    description: 'Novus Studios website packages — Starter, Standard and Premium starting points, plus custom projects scoped around your content, functionality and goals.',
    path: '/pricing/',
    schema: [
        serviceLd({ name: 'Website Design Packages', description: 'Starter, Standard and Premium website packages plus custom projects — scoped around your content, functionality and objectives.', path: '/pricing/', serviceType: 'Website design packages' }),
        crumbLd([{ label: 'Home', href: '/' }, { label: 'Pricing' }]),
        faqLd([
            ['What happens after I request a quote?', 'We review your requirements, confirm the most suitable package and scope, and send a written quotation covering deliverables, exclusions, timeline, fees and terms.'],
            ['Can I request changes to a package?', 'Yes — packages are starting points, not fixed products. Tell us what you need and we will scope it honestly, including when a custom arrangement is better value.'],
            ['Who owns the source code?', 'You do — agreed source files and access are handed over after the payment and handover conditions in the contract are met. Third-party libraries, licensed assets and subscription services are identified separately in the quotation.'],
            ['Are hosting and domain included?', 'Not by default — they are typically registered in your name and may be separately scoped. This is always clarified in the quotation so there are no surprises.'],
            ['Can you work with my existing website?', 'Often, yes — for redesigns and improvements we start by reviewing what exists, what works and what should be kept.'],
            ['What if I need features beyond the package?', 'That is what the custom project route is for — tell us the requirement and we will scope it properly rather than forcing it into a package.'],
        ]),
    ],
    content: `
        <section class="page-hero">
            <div class="container">
                ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Pricing' }])}
                <span class="eyebrow">Website packages</span>
                <h1>Website Packages, Thoughtfully Structured.</h1>
                <p>Choose a starting point based on the kind of website your business needs. Every project is scoped around its content, functionality and objectives. Tell us what you have in mind and we will confirm the most suitable package and quotation.</p>
            </div>
        </section>

        <section class="section section--stone">
            <div class="container">
                <div class="package-grid">
                    ${packageCard('01', 'Starter', 'A focused, professional online presence for a business that needs a clear place to be found and contacted.', [
                        'One-page custom-designed website',
                        'Mobile-responsive layout',
                        'Contact or reservation form, depending on the business use case',
                        'WhatsApp integration',
                        'Google Maps embed where relevant',
                        'Basic on-page SEO setup',
                        'Delivery target: approximately one week after receipt of required content, assets, approvals and access',
                        'Full source code ownership and handover',
                    ], false, { href: '/inquiry/?type=quote&division=digital-solutions&service=website-design-development&package=starter', label: 'Request a Starter Quote' })}
                    ${packageCard('02', 'Standard', 'A more complete website for a business that needs multiple pages, a stronger design system and richer interactions.', [
                        'Website of up to five pages',
                        'Custom visual design system aligned with the brand',
                        'Responsive layouts for mobile, tablet and desktop',
                        'Refined animations and micro-interactions, used selectively',
                        'Interactive navigation or menu sections where relevant to the business',
                        'Contact form with email notification, subject to the selected email setup',
                        'On-page SEO setup plus relevant schema markup',
                        'WhatsApp integration where appropriate',
                        'Full source code ownership and handover',
                    ], true, { href: '/inquiry/?type=quote&division=digital-solutions&service=website-design-development&package=standard', label: 'Request a Standard Quote' })}
                    ${packageCard('03', 'Premium', 'A more extensive digital experience for businesses with broader content, functionality or brand requirements.', [
                        'Flexible page count, scoped to the approved project requirements',
                        'More bespoke visual direction and page layouts',
                        'Cinematic or advanced motion design where it serves the experience and remains performant',
                        'Advanced on-page SEO foundations and relevant local/business schema where appropriate',
                        'WhatsApp integration and agreed third-party integrations',
                        'More involved content structure and user journeys',
                        'Responsive implementation and cross-device testing',
                        'Full source code ownership and handover',
                    ], false, { href: '/inquiry/?type=quote&division=digital-solutions&service=website-design-development&package=premium', label: 'Discuss a Premium Project' })}
                </div>
                <p style="text-align:center; color: var(--color-slate); font-size: var(--text-sm); margin-top: var(--space-lg); max-width: 70ch; margin-left:auto; margin-right:auto;">
                    Domain registration, hosting, premium plugins, paid stock assets, advertising spend, copywriting, photography, advanced integrations and ongoing maintenance may be separately scoped where applicable. All are confirmed in your written quotation.
                </p>
            </div>
        </section>

        <section class="section section--white">
            <div class="container">
                <div class="faq reveal" style="margin: 0 auto;">
                    <details class="faq__item">
                        <summary>What happens after I request a quote?</summary>
                        <p>We review your requirements, confirm the most suitable package and scope, and send a written quotation covering deliverables, exclusions, timeline, fees and terms.</p>
                    </details>
                    <details class="faq__item">
                        <summary>Can I request changes to a package?</summary>
                        <p>Yes — packages are starting points, not fixed products. Tell us what you need and we will scope it honestly, including when a custom arrangement is better value.</p>
                    </details>
                    <details class="faq__item">
                        <summary>Who owns the source code?</summary>
                        <p>You do — agreed source files and access are handed over after the payment and handover conditions in the contract are met. Third-party libraries, licensed assets and subscription services are identified separately in the quotation.</p>
                    </details>
                    <details class="faq__item">
                        <summary>Are hosting and domain included?</summary>
                        <p>Not by default — they are typically registered in your name and may be separately scoped. This is always clarified in the quotation so there are no surprises.</p>
                    </details>
                    <details class="faq__item">
                        <summary>Can you work with my existing website?</summary>
                        <p>Often, yes — for redesigns and improvements we start by reviewing what exists, what works and what should be kept.</p>
                    </details>
                    <details class="faq__item">
                        <summary>What if I need features beyond the package?</summary>
                        <p>That is what the custom project route is for — tell us the requirement and we will scope it properly rather than forcing it into a package.</p>
                    </details>
                </div>
            </div>
        </section>

        <section class="section section--charcoal">
            <div class="container">
                <div class="custom-project reveal">
                    <span class="eyebrow" style="justify-content:center;">Custom projects</span>
                    <h2>Your Requirements Don't Fit a Package?</h2>
                    <p>Ecommerce stores, custom platforms, web applications and multi-service engagements are scoped individually. Tell us what you are building and we will recommend the right approach.</p>
                    <a href="/inquiry/?type=quote&division=digital-solutions&package=custom" class="btn btn--accent">Discuss a Custom Project</a>
                </div>
            </div>
        </section>
`,
});

/* ============================ INQUIRY ============================ */

page('inquiry', {
    title: 'Make an Inquiry | Novus Studios Kenya',
    description: 'Contact Novus Studios for a quote, consultation or general service inquiry. Tell us about your business and we will recommend the right next step.',
    path: '/inquiry/',
    schema: [
        webPageLd({ name: 'Make an Inquiry', description: 'Contact Novus Studios for a quote, consultation or general service inquiry.', path: '/inquiry/', type: 'ContactPage' }),
        crumbLd([{ label: 'Home', href: '/' }, { label: 'Inquiry' }]),
    ],
    content: `
        <section class="page-hero">
            <div class="container">
                ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Inquiry' }])}
                <span class="eyebrow">Inquiry</span>
                <h1 id="inquiryHeading">Tell Us What You Need.</h1>
                <p>Request a quote, book a consultation or make a general service inquiry. Fields marked with an asterisk are required.</p>
            </div>
        </section>

        <section class="section section--white">
            <div class="container">
                <div class="inquiry-layout">
                    <aside class="inquiry-aside reveal">
                        <h2>What happens next</h2>
                        <ul>
                            <li>We review your inquiry and check fit.</li>
                            <li>We reply with questions or a proposed next step.</li>
                            <li>For quotes, you receive a written proposal before any work begins.</li>
                        </ul>
                        <div class="callout">
                            <p><strong>Please do not send</strong> passwords, KRA credentials, PINs, one-time codes or bank details through this form. If documents are needed later, we agree a secure method first.</p>
                        </div>
                    </aside>

                    <div class="form-card reveal">
                        <form id="inquiryForm" action="https://formsubmit.co/insightsmanforge@gmail.com" method="POST" novalidate>
                            <input type="hidden" name="_captcha" value="false">
                            <input type="hidden" name="_template" value="table">
                            <input type="hidden" name="_next" value="https://novustudios.co.ke/thank-you.html">
                            <input type="hidden" name="_subject" id="inqSubject" value="New inquiry from Novus Studios website">
                            <input type="hidden" name="_autoresponse" value="Thank you for your inquiry to Novus Studios. We have received it and will respond as soon as we are able.">
                            <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off">
                            <div id="inqStatus" class="form-status"></div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="inqName">Full Name <span class="required">*</span></label>
                                    <input type="text" id="inqName" name="name" required autocomplete="name">
                                    <p class="field-error" id="err-name">Please enter your name.</p>
                                </div>
                                <div class="form-group">
                                    <label for="inqBusiness">Business name</label>
                                    <input type="text" id="inqBusiness" name="business_name" autocomplete="organization">
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="inqEmail">Email Address <span class="required">*</span></label>
                                    <input type="email" id="inqEmail" name="email" required autocomplete="email">
                                    <p class="field-error" id="err-email">Please enter a valid email address.</p>
                                </div>
                                <div class="form-group">
                                    <label for="inqPhone">Phone / WhatsApp</label>
                                    <input type="tel" id="inqPhone" name="phone" autocomplete="tel">
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="inqType">How can we help? <span class="required">*</span></label>
                                    <select id="inqType" name="inquiry_type" required>
                                        <option value="" disabled selected>Select inquiry type</option>
                                        <option value="quote">Request a Quote</option>
                                        <option value="consultation">Book a Consultation</option>
                                        <option value="inquiry">General Service Inquiry</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label for="inqDivision">Service division</label>
                                    <select id="inqDivision" name="division">
                                        <option value="" selected>Not sure yet</option>
                                        <option value="digital-solutions">Digital Solutions</option>
                                        <option value="marketing-customer-acquisition">Marketing &amp; Customer Acquisition</option>
                                        <option value="business-growth-strategy">Business Growth &amp; Strategy</option>
                                        <option value="business-tax-support">Business &amp; Tax Support</option>
                                    </select>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="inqService">Specific service</label>
                                <select id="inqService" name="service">
                                    <option value="">Select a service (optional)</option>
                                </select>
                            </div>

                            <div class="form-group" id="serviceOtherField" hidden>
                                <label for="inqServiceOther">Please specify the service <span class="required">*</span></label>
                                <input type="text" id="inqServiceOther" name="service_other" placeholder="Tell us what you need help with">
                                <p class="field-error" id="err-serviceOther">Please tell us what service you need.</p>
                            </div>

                            <div class="form-group" id="packageField" hidden>
                                <label for="inqPackage">Website package</label>
                                <select id="inqPackage" name="package">
                                    <option value="" selected>Select a package (optional)</option>
                                    <option value="starter">Starter</option>
                                    <option value="standard">Standard</option>
                                    <option value="premium">Premium</option>
                                    <option value="custom">Custom / not sure</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label for="inqMessage">Brief description <span class="required">*</span></label>
                                <textarea id="inqMessage" name="message" rows="5" required placeholder="Tell us about your business, the project or the question you have in mind."></textarea>
                                <p class="field-error" id="err-message">Please tell us briefly what you need.</p>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="inqContactPref">Preferred contact method</label>
                                    <select id="inqContactPref" name="contact_preference">
                                        <option value="" selected>No preference</option>
                                        <option value="email">Email</option>
                                        <option value="phone">Phone call</option>
                                        <option value="whatsapp">WhatsApp</option>
                                    </select>
                                </div>
                                <div class="form-group" id="consultDateField" hidden>
                                    <label for="inqDate">Preferred consultation window</label>
                                    <input type="text" id="inqDate" name="preferred_window" placeholder="e.g. weekday mornings, next week">
                                    <p style="font-size: var(--text-xs); color: var(--color-grey); margin-top: 0.3rem;">Requests are confirmed manually — this does not book a slot.</p>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="inqBudget">Budget range (optional)</label>
                                <select id="inqBudget" name="budget_range">
                                    <option value="" selected>Prefer not to say</option>
                                    <option value="under-50k">Under KES 50,000</option>
                                    <option value="50k-150k">KES 50,000 – 150,000</option>
                                    <option value="150k-500k">KES 150,000 – 500,000</option>
                                    <option value="500k-plus">Over KES 500,000</option>
                                    <option value="unsure">Not sure yet</option>
                                </select>
                            </div>

                            <label class="consent-row" for="inqConsent">
                                <input type="checkbox" id="inqConsent" name="consent" value="yes" required>
                                <span>I agree to be contacted by Novus Studios about this inquiry. We will only use your details to respond to you.</span>
                            </label>
                            <p class="field-error" id="err-consent">Please confirm we may contact you about this inquiry.</p>

                            <button type="submit" class="btn btn--primary">
                                <span class="btn-text">Submit Inquiry</span>
                            </button>
                        </form>

                        <div class="inquiry-success" id="inquirySuccess">
                            <h2>Inquiry Received.</h2>
                            <p>Thank you — we have your details and will review your inquiry. We will respond with questions or a proposed next step as soon as we are able. There is no need to submit the form again.</p>
                            <p style="margin-top: var(--space-md);"><a href="/" class="btn btn--outline">Back to Home</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <script>
        (function () {
            var DIVISIONS = {
                'digital-solutions': [
                    ['website-design-development', 'Website design & development'],
                    ['ecommerce-development', 'Ecommerce development'],
                    ['website-redesign', 'Website redesign'],
                    ['seo', 'Search engine optimisation (SEO)'],
                    ['website-management-maintenance', 'Website management & maintenance'],
                    ['branding-digital-identity', 'Branding & digital identity'],
                    ['landing-pages-platforms', 'Landing pages & digital platforms']
                ],
                'marketing-customer-acquisition': [
                    ['digital-marketing', 'Digital marketing'],
                    ['lead-generation', 'Lead generation'],
                    ['content-strategy', 'Content strategy'],
                    ['online-advertising', 'Online advertising & campaign management']
                ],
                'business-growth-strategy': [
                    ['growth-strategy', 'Business growth strategy'],
                    ['strategic-consultation', 'Strategic consultation'],
                    ['business-development', 'Business development'],
                    ['market-opportunity-identification', 'Market & opportunity identification'],
                    ['acquisition-retention-strategy', 'Customer acquisition & retention strategy']
                ],
                'business-tax-support': [
                    ['kra-registration', 'KRA registration & related support'],
                    ['tax-filing-assistance', 'Tax filing assistance'],
                    ['tax-compliance-support', 'Tax compliance support'],
                    ['business-registration-admin', 'Business registration & administrative assistance'],
                    ['general-business-support', 'General business support']
                ]
            };
            var DIVISION_LABELS = {
                'digital-solutions': 'Digital Solutions',
                'marketing-customer-acquisition': 'Marketing & Customer Acquisition',
                'business-growth-strategy': 'Business Growth & Strategy',
                'business-tax-support': 'Business & Tax Support'
            };
            var TYPE_LABELS = { quote: 'Request a Quote', consultation: 'Book a Consultation', inquiry: 'General Service Inquiry' };

            var form = document.getElementById('inquiryForm');
            var typeSel = document.getElementById('inqType');
            var divSel = document.getElementById('inqDivision');
            var svcSel = document.getElementById('inqService');
            var pkgSel = document.getElementById('inqPackage');
            var pkgField = document.getElementById('packageField');
            var dateField = document.getElementById('consultDateField');
            var heading = document.getElementById('inquiryHeading');
            var status = document.getElementById('inqStatus');
            var success = document.getElementById('inquirySuccess');

            var svcOtherField = document.getElementById('serviceOtherField');
            var svcOtherInput = document.getElementById('inqServiceOther');

            function rebuildServices(keepValue) {
                var div = divSel.value;
                svcSel.innerHTML = '<option value="">Select a service (optional)</option>';
                (DIVISIONS[div] || []).forEach(function (pair) {
                    var opt = document.createElement('option');
                    opt.value = pair[0];
                    opt.textContent = pair[1];
                    svcSel.appendChild(opt);
                });
                var otherOpt = document.createElement('option');
                otherOpt.value = 'other';
                otherOpt.textContent = 'Other — please specify';
                svcSel.appendChild(otherOpt);
                if (keepValue && (DIVISIONS[div] || []).some(function (p) { return p[0] === keepValue; })) {
                    svcSel.value = keepValue;
                }
                syncServiceOther();
            }

            function syncServiceOther() {
                var isOther = svcSel.value === 'other';
                svcOtherField.hidden = !isOther;
                if (!isOther) svcOtherInput.value = '';
            }

            function syncContext() {
                var type = typeSel.value;
                var div = divSel.value;
                var pkg = pkgSel.value;

                // package field: relevant for quotes on digital solutions or unsure
                var showPkg = type === 'quote' && (!div || div === 'digital-solutions');
                pkgField.hidden = !showPkg;
                if (!showPkg) pkgSel.value = '';

                // consultation window only for consultation mode
                dateField.hidden = type !== 'consultation';
                if (type !== 'consultation') document.getElementById('inqDate').value = '';

                // contextual heading
                var label = TYPE_LABELS[type] || 'Make an Inquiry';
                if (type === 'quote' && pkg && pkg !== 'custom') {
                    label = 'Request a ' + pkg.charAt(0).toUpperCase() + pkg.slice(1) + ' Website Quote';
                } else if (div && DIVISION_LABELS[div]) {
                    label += ' — ' + DIVISION_LABELS[div];
                }
                heading.textContent = label;

                // subject line for the notification email
                document.getElementById('inqSubject').value =
                    'New inquiry (' + (TYPE_LABELS[type] || 'General') + ')' +
                    (DIVISION_LABELS[div] ? ' — ' + DIVISION_LABELS[div] : '');
            }

            // prefill from query params: ?type=quote&division=...&service=...&package=...
            var params = new URLSearchParams(window.location.search);
            var wantedType = params.get('type');
            var wantedDiv = params.get('division');
            var wantedSvc = params.get('service');
            var wantedPkg = params.get('package');

            if (wantedType && TYPE_LABELS[wantedType]) typeSel.value = wantedType;
            if (wantedDiv && DIVISIONS[wantedDiv]) divSel.value = wantedDiv;
            rebuildServices(wantedSvc);
            if (wantedPkg) pkgSel.value = wantedPkg;
            syncContext();

            typeSel.addEventListener('change', syncContext);
            divSel.addEventListener('change', function () { rebuildServices(''); syncContext(); });
            pkgSel.addEventListener('change', syncContext);
            svcSel.addEventListener('change', function () {
                syncServiceOther();
                if (svcSel.value === 'other') svcOtherInput.focus();
            });

            function setErr(id, show) {
                var el = document.getElementById('err-' + id);
                var input = document.getElementById('inq' + id.charAt(0).toUpperCase() + id.slice(1));
                if (el) el.classList.toggle('is-visible', show);
                if (input) input.classList.toggle('is-invalid', show);
            }

            form.addEventListener('submit', function (e) {
                e.preventDefault();
                var ok = true;
                setErr('name', !document.getElementById('inqName').value.trim());
                var emailOk = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(document.getElementById('inqEmail').value.trim());
                setErr('email', !emailOk);
                setErr('message', !document.getElementById('inqMessage').value.trim());
                var consent = document.getElementById('inqConsent');
                setErr('consent', !consent.checked);
                var otherErr = document.getElementById('err-serviceOther');
                var otherBad = svcSel.value === 'other' && !svcOtherInput.value.trim();
                if (otherErr) otherErr.classList.toggle('is-visible', otherBad);
                svcOtherInput.classList.toggle('is-invalid', otherBad);
                ok = !document.getElementById('err-name').classList.contains('is-visible')
                  && !document.getElementById('err-email').classList.contains('is-visible')
                  && !document.getElementById('err-message').classList.contains('is-visible')
                  && !otherBad
                  && consent.checked;
                if (!ok) return;

                status.className = 'form-status is-visible is-success';
                status.textContent = 'Sending your inquiry...';
                var btn = form.querySelector('button[type="submit"]');
                btn.disabled = true;

                var controller = window.AbortController ? new AbortController() : null;
                var timeoutId = controller ? setTimeout(function () { controller.abort(); }, 20000) : null;

                fetch('https://formsubmit.co/ajax/insightsmanforge@gmail.com', {
                    method: 'POST',
                    body: new FormData(form),
                    headers: { 'Accept': 'application/json' },
                    signal: controller ? controller.signal : undefined
                })
                .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
                .then(function (result) {
                    clearTimeout(timeoutId);
                    if (result.ok && result.data && result.data.success === 'true') {
                        form.style.display = 'none';
                        success.classList.add('is-visible');
                    } else { throw new Error('rejected'); }
                })
                .catch(function () {
                    clearTimeout(timeoutId);
                    status.className = 'form-status is-visible is-error';
                    status.textContent = 'Your inquiry could not be sent. Please try again or email us directly at info@novustudios.co.ke.';
                    btn.disabled = false;
                });
            });
        })();
        </script>
`,
});

/* ============================ PORTFOLIO ============================ */

const portfolioData = [
    // ---- Client projects ----
    { name: 'Silk Oak Hotels', sector: 'Hospitality', type: 'client', img: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&auto=format&fit=crop&q=80', url: 'https://silk-oak-hotels.vercel.app/', desc: 'Hotel group website for Silk Oak Hotels\u2019 three Nairobi locations (Kasarani, Utawala and CBD) — rooms, dining, bar, spa, conference venues and booking enquiries.', services: ['Web design', 'Multi-location', 'Booking flow'] },
    { name: 'Sunstar Hotel', sector: 'Hospitality', type: 'client', img: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&auto=format&fit=crop&q=80', url: 'https://sunstar-hotel.vercel.app/', desc: 'Hotel website for Sunstar Hotel, Garden Estate — room types, restaurant and lounge, conference facilities, airport transfers, guest reviews and online booking.', services: ['Web design', 'Booking & payments', 'Testimonials'] },
    { name: 'Rey Sarey Gardens', sector: 'Hospitality & Dining', type: 'client', img: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&auto=format&fit=crop&q=80', url: 'https://rey-sarey-gardens.vercel.app/', desc: 'Restaurant website for Rey Sarey Gardens on the Northern Bypass — menus, fireplace ambience, garden dining, live music, reservations and event enquiries.', services: ['Web design', 'Reservations', 'Menu content'] },
    { name: 'JerDen Smiles Dental Clinic', sector: 'Healthcare', type: 'client', img: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop&q=80', url: 'https://jer-den-smiles-dental-clinic-githur.vercel.app/', desc: 'Dental clinic website for JerDen Smiles, Githurai 45 — scaling, whitening, braces, extractions and pediatric dentistry, multi-location info and appointment booking.', services: ['Web design', 'Booking system', 'Local SEO'] },
    { name: 'Shelter Way Agencies', sector: 'Real Estate', type: 'client', img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop&q=80', url: 'https://shelter-way-agencies.vercel.app/', desc: 'Property agency website for Shelter Way Agencies, Githurai 45 — property management, rentals, land and property sales, and landlord and tenant services.', services: ['Web design', 'Service showcase', 'Lead capture'] },
    { name: 'Freyjose College', sector: 'Education', type: 'client', img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&auto=format&fit=crop&q=80', url: 'https://freyjose-college-premium-technical.vercel.app/', desc: 'College website for Freyjose College, Ngong Town — business, ICT and beauty programmes, certificates and diplomas, intakes, FAQs and online applications.', services: ['Web design', 'Application form', 'Programme content'] },
    { name: 'Sheraton Catering College', sector: 'Education & Hospitality', type: 'client', img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&auto=format&fit=crop&q=80', url: 'https://sheraton-catering-college.vercel.app/', desc: 'Hospitality college website for Sheraton Catering College, Githurai — culinary arts, baking, hotel management and food & beverage programmes, corporate training and admissions.', services: ['Web design', 'Admissions', 'AI assistant'] },
    { name: 'Gorgeous Looks College', sector: 'Education & Beauty', type: 'client', img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&auto=format&fit=crop&q=80', url: 'https://gorgeous-looks-college.vercel.app/', desc: 'Beauty college website for Gorgeous Looks College, Githurai 45 — cosmetology, skincare, hair, men\u2019s grooming and beauty-education programmes with certifications and admissions.', services: ['Web design', 'Programme showcase', 'Admissions'] },
    { name: 'Gladpoint College of Business Studies', sector: 'Education', type: 'client', img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=80', url: 'https://gladpoint-college-of-business-studi.vercel.app/', desc: 'Business college website for Gladpoint College, Kasarani — business, accountancy, ICT, languages and secretarial courses, KNEC exam-centre status and enrolment support.', services: ['Web design', 'Course catalogue', 'Enquiry flows'] },
    { name: 'Brian Isaji Photography', sector: 'Creative Services', type: 'client', img: 'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?w=800&auto=format&fit=crop&q=80', url: 'https://brian-isaji-photography.vercel.app/', desc: 'Portfolio website for photographer and visual storyteller Brian Isaji — photography, videography, creative consultancy and event coverage with galleries, booking and testimonials.', services: ['Web design', 'Portfolio', 'Booking flow'] },
    { name: 'Fitness Solutions Kenya', sector: 'Fitness & Commercial', type: 'client', img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&auto=format&fit=crop&q=80', url: 'https://fitness-solutions-ke.vercel.app/', desc: 'Website for Fitness Solutions Kenya — premium gym equipment supply and turnkey commercial fitness facility design for hotels, corporates and residential projects across Kenya.', services: ['Web design', 'Service showcase', 'Lead generation'] },
    // ---- Internal demonstrations ----
    { name: 'Chef Portfolio', sector: 'Food & Hospitality', type: 'demo', img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80', url: 'https://chef-khaki.vercel.app/', desc: 'A professional portfolio concept for a culinary professional — clean, food-focused design with direct contact.', services: ['Web design', 'Responsive build'] },
    { name: 'Coffee Shop', sector: 'Food & Beverage', type: 'demo', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80', url: 'https://koffee-psi.vercel.app/', desc: 'An elegant concept for a coffee shop — menu, location and ordering flow in a warm interface.', services: ['Web design', 'Ordering flow'] },
    { name: 'Real Estate Agency', sector: 'Property', type: 'demo', img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&auto=format&fit=crop&q=80', url: 'https://real-estate-agency-umber.vercel.app/', desc: 'A property platform concept with listings, search functionality and agent profiles.', services: ['Platform development', 'Search & filtering'] },
    { name: 'Training Studio', sector: 'Health & Fitness', type: 'demo', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&auto=format&fit=crop&q=80', url: 'https://novus-training-studio.vercel.app/', desc: 'A fitness studio concept with class schedules, trainer profiles and membership options.', services: ['Web design', 'Content structure'] },
    { name: 'Luxury Hotel', sector: 'Hospitality', type: 'demo', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=80', url: 'https://stardom-hotel.vercel.app/', desc: 'A hotel booking platform concept — room selection, availability and reservations.', services: ['Platform development', 'Booking flow'] },
    { name: 'Interior Design', sector: 'Design Services', type: 'demo', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&auto=format&fit=crop&q=80', url: 'https://novus-interior-design.vercel.app/', desc: 'A portfolio concept for an interior design studio — projects, services and philosophy.', services: ['Web design', 'Portfolio layout'] },
    { name: 'Plot Listings', sector: 'Real Estate', type: 'demo', img: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&auto=format&fit=crop&q=80', url: 'https://novus-plot-listings.vercel.app/', desc: 'A land-listings platform concept with filtering and map-based browsing.', services: ['Platform development', 'Map integration'] },
    { name: 'Restaurant', sector: 'Food & Hospitality', type: 'demo', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80', url: 'https://novus-restaurant.vercel.app/', desc: 'A restaurant website concept with menu, reservations and gallery.', services: ['Web design', 'Reservation flow'] },
    { name: 'Blog Platform', sector: 'Content & Publishing', type: 'demo', img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&auto=format&fit=crop&q=80', url: 'https://novus-blog-ten.vercel.app/', desc: 'A content platform concept with categories, search and a focused reading experience.', services: ['Platform development', 'Content management'] },
];

const portfolioCards = portfolioData.map(p => `
                    <article class="portfolio-card" data-filter-card="${p.type}">
                        <div class="portfolio-card__media" style="background-image: url('${p.img}')">
                            <span class="portfolio-card__badge">${p.type === 'client' ? 'Client Project' : 'Internal Demonstration'}</span>
                        </div>
                        <div class="portfolio-card__body">
                            <span class="portfolio-card__sector">${p.sector}</span>
                            <h3>${p.name}</h3>
                            <p>${p.desc}</p>
                            <div class="portfolio-card__features">
                                ${p.services.map(s => `<span>${s}</span>`).join('')}
                            </div>
                            <div class="portfolio-card__actions">
                                <a href="${p.url}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${p.name} live project">Visit live project →</a>
                            </div>
                        </div>
                    </article>`).join('');

page('portfolio', {
    title: 'Portfolio | Websites & Digital Projects by Novus Studios Kenya',
    description: 'Novus Studios portfolio — client websites and platforms across hospitality, education, healthcare and real estate, each live and visitable.',
    path: '/portfolio/',
    schema: [
        webPageLd({ name: 'Novus Studios Portfolio', description: 'Client websites and platforms built by Novus Studios across hospitality, education, healthcare, real estate and more — each live and visitable.', path: '/portfolio/', type: 'CollectionPage' }),
        crumbLd([{ label: 'Home', href: '/' }, { label: 'Portfolio' }]),
        {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Novus Studios portfolio projects',
            itemListElement: portfolioData.map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: p.name,
                url: p.url,
            })),
        },
    ],
    content: `
        <section class="page-hero">
            <div class="container">
                ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Portfolio' }])}
                <span class="eyebrow">Portfolio</span>
                <h1>Our Work. Our Approach. Our Capabilities.</h1>
                <p>Websites and platforms built by the Novus Studios team — each one live and visitable. Client projects are labelled as such; demonstration builds are shown for reference.</p>
            </div>
        </section>

        <section class="section section--stone">
            <div class="container">
                <div class="filter-bar" data-filter-bar role="group" aria-label="Filter projects">
                    <button type="button" data-filter="all" aria-pressed="true">All work</button>
                    <button type="button" data-filter="client" aria-pressed="false">Client projects</button>
                    <button type="button" data-filter="demo" aria-pressed="false">Demonstrations</button>
                </div>
                <div class="portfolio-grid">
                    ${portfolioCards}
                </div>
                <p style="margin-top: var(--space-lg); color: var(--color-slate); font-size: var(--text-sm);">
                    Cards marked "Client Project" are live websites built for clients. Cards marked "Internal Demonstration" are concept builds created by the Novus Studios team.
                </p>
            </div>
        </section>

        <section class="section section--white">
            <div class="container">
                <div class="prose reveal" style="margin: 0 auto; text-align: center;">
                    <h2>Want something similar for your business?</h2>
                    <p style="margin-bottom: var(--space-lg);">Tell us what you are building — we will recommend the right approach and scope.</p>
                    <a href="/inquiry/?type=inquiry&division=digital-solutions" class="btn btn--primary">Discuss a Similar Project</a>
                </div>
            </div>
        </section>
`,
});

/* ============================ CONSULTATION ============================ */

page('consultation', {
    title: 'Strategic Consultation | Novus Studios Kenya',
    description: 'A focused, paid strategic consultation with Novus Studios — structured thinking for business owners weighing growth, digital or operational decisions.',
    path: '/consultation/',
    schema: [
        serviceLd({ name: 'Strategic Consultation', description: 'A focused, paid strategic consultation for business owners weighing growth, digital or operational decisions.', path: '/consultation/', serviceType: 'Strategic business consultation' }),
        crumbLd([{ label: 'Home', href: '/' }, { label: 'Consultation' }]),
    ],
    content: `
        <section class="page-hero">
            <div class="container">
                ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Consultation' }])}
                <span class="price-flag">Paid service</span>
                <span class="eyebrow">Strategic consultation</span>
                <h1>Sometimes, the Most Valuable Next Step Is a Conversation.</h1>
                <p>Use a focused consultation to discuss a business challenge, explore an opportunity or gain a clearer view of the options available. We begin by understanding the context before recommending a way forward.</p>
            </div>
        </section>

        <section class="section section--white">
            <div class="container">
                <div class="split">
                    <div class="prose reveal">
                        <h2>Who it is for</h2>
                        <p>Business owners and decision-makers with a defined question, challenge or opportunity — whether that is growth strategy, a major digital decision, or an administrative matter such as KRA or tax processes.</p>

                        <h2>What to expect</h2>
                        <ul class="checks">
                            <li>A structured discussion focused on your situation</li>
                            <li>Relevant questions that surface what actually matters</li>
                            <li>Practical observations, honestly given</li>
                            <li>Agreed next steps — including the honest answer that no further work is needed</li>
                        </ul>

                        <h2>What to prepare</h2>
                        <p>A short description of the business, the challenge or opportunity, and what you hope to clarify. The more context you bring, the more useful the session.</p>

                        <h2>A note on scope</h2>
                        <p>A consultation is not a substitute for specialist legal, tax, accounting or other regulated professional advice where such advice is required. Where that boundary applies, we will say so and explain the appropriate referral.</p>
                    </div>
                    <div class="reveal">
                        <div class="card" style="margin-bottom: var(--space-md);">
                            <h3>Why paid?</h3>
                            <p>A consultation commits real time and structured thinking from the team. Pricing, duration and booking terms are confirmed when you enquire — nothing is charged until terms are agreed.</p>
                        </div>
                        <div class="card">
                            <h3>Not sure it is right for you?</h3>
                            <p>If you are ready to discuss a specific project scope, a general inquiry may serve you better. We will tell you honestly which fits.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="section section--stone">
            <div class="container">
                <div class="prose reveal" style="margin: 0 auto; text-align: center;">
                    <h2>Ready for a clearer view?</h2>
                    <p style="margin-bottom: var(--space-lg);">Book a consultation through the inquiry form — tell us what you want to discuss.</p>
                    <a href="/inquiry/?type=consultation" class="btn btn--primary">Book a Consultation</a>
                </div>
            </div>
        </section>
`,
});

/* ============================ CONTACT ============================ */

page('contact', {
    title: 'Contact Novus Studios | Nairobi, Kenya',
    description: 'Contact Novus Studios in Nairobi, Kenya — email, phone, WhatsApp or the enquiry form. Tell us about your business and we will recommend the right next step.',
    path: '/contact/',
    schema: [
        webPageLd({ name: 'Contact Novus Studios', description: 'Contact Novus Studios in Nairobi, Kenya — email, phone, WhatsApp or the enquiry form.', path: '/contact/', type: 'ContactPage' }),
        crumbLd([{ label: 'Home', href: '/' }, { label: 'Contact' }]),
    ],
    content: `
        <section class="page-hero">
            <div class="container">
                ${breadcrumb([{ label: 'Home', href: '/' }, { label: 'Contact' }])}
                <span class="eyebrow">Contact</span>
                <h1>Let's Start a Conversation.</h1>
                <p>Have a question, a potential collaboration or a general enquiry? Send us a message and the team will get back to you. Looking for a specific service? Our <a href="/inquiry/" style="color: var(--color-champagne); font-weight: 700;">inquiry form</a> gets you to the right place faster.</p>
            </div>
        </section>

        <section class="section section--white">
            <div class="container">
                <div class="contact-layout">
                    <div class="reveal">
                        <h2 style="font-size: var(--text-2xl); margin-bottom: var(--space-lg);">Reach us directly</h2>
                        <div class="contact-methods">
                            <div class="contact-method">
                                <span class="contact-method__icon" aria-hidden="true">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                                </span>
                                <div>
                                    <h3>Email</h3>
                                    <a href="mailto:info@novustudios.co.ke">info@novustudios.co.ke</a>
                                </div>
                            </div>
                            <div class="contact-method">
                                <span class="contact-method__icon" aria-hidden="true">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                                </span>
                                <div>
                                    <h3>Phone</h3>
                                    <a href="tel:+254796580516">+254 796 580 516</a>
                                </div>
                            </div>
                            <div class="contact-method contact-method--whatsapp">
                                <span class="contact-method__icon" aria-hidden="true">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                                </span>
                                <div>
                                    <h3>WhatsApp</h3>
                                    <a href="https://wa.me/254796580516" target="_blank" rel="noopener noreferrer">Chat with us on WhatsApp — fastest response</a>
                                </div>
                            </div>
                            <div class="contact-method">
                                <span class="contact-method__icon" aria-hidden="true">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                                </span>
                                <div>
                                    <h3>Location</h3>
                                    <p>Nairobi, Kenya</p>
                                </div>
                            </div>
                            <div class="contact-method">
                                <span class="contact-method__icon" aria-hidden="true">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                                </span>
                                <div>
                                    <h3>Working hours</h3>
                                    <p>Monday – Friday, 9:00 – 18:00</p>
                                </div>
                            </div>
                        </div>
                        <p style="margin-top: var(--space-md); font-size: var(--text-sm); color: var(--color-slate);">
                            <!-- TODO: confirm whether published hours remain accurate -->
                            For service-specific enquiries, quotes and consultations, please use the
                            <a href="/inquiry/" style="color: var(--color-champagne); font-weight: 700;">service inquiry form</a> so we can route you correctly.
                        </p>
                    </div>

                    <div class="reveal">
                        <div class="form-card">
                            <h2 style="font-size: var(--text-2xl);">General Enquiry</h2>
                            <p style="color: var(--color-slate); font-size: var(--text-sm); margin-bottom: var(--space-lg);">
                                For questions, partnerships or matters that do not fit a specific service.
                            </p>
                            <form id="contactForm" class="contact-form" action="https://formsubmit.co/bernardkingori026@gmail.com" method="POST">
                                <input type="hidden" name="_captcha" value="false">
                                <input type="hidden" name="_next" value="https://novustudios.co.ke/thank-you.html">
                                <input type="hidden" name="_template" value="table">
                                <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off">
                                <input type="hidden" name="_subject" value="General enquiry from Novus Studios website">
                                <input type="hidden" name="_autoresponse" value="Thank you for contacting Novus Studios! We've received your message and will get back to you soon.">
                                <div id="formStatus" class="form-status"></div>

                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="name">Full Name <span class="required">*</span></label>
                                        <input type="text" id="name" name="name" required autocomplete="name">
                                    </div>
                                    <div class="form-group">
                                        <label for="email">Email Address <span class="required">*</span></label>
                                        <input type="email" id="email" name="email" required autocomplete="email">
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="subject">Subject <span class="required">*</span></label>
                                    <select id="subject" name="subject" required>
                                        <option value="" disabled selected>Select a subject</option>
                                        <option value="General question">General question</option>
                                        <option value="Partnership">Partnership</option>
                                        <option value="Careers">Careers</option>
                                        <option value="Press">Press</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div class="form-group" id="subjectOtherField" hidden>
                                    <label for="subjectOther">Please specify <span class="required">*</span></label>
                                    <input type="text" id="subjectOther" name="subject_other" placeholder="Tell us what your enquiry is about">
                                </div>

                                <div class="form-group">
                                    <label for="message">Your Message <span class="required">*</span></label>
                                    <textarea id="message" name="message" rows="5" required></textarea>
                                </div>

                                <button type="submit" class="btn btn--primary">
                                    <span class="btn-text">Send Message</span><span aria-hidden="true">→</span>
                                </button>
                            </form>
                            <p class="form-note">We use your details only to respond to your enquiry.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="section section--stone">
            <div class="container">
                <div class="section-head reveal" style="margin-left:auto; margin-right:auto; text-align:center;">
                    <span class="eyebrow" style="justify-content:center;">What happens next</span>
                    <h2>From Message to Meeting in Three Steps.</h2>
                </div>
                <div class="card-grid reveal">
                    <div class="card">
                        <span class="card__index">01</span>
                        <h3>You reach out</h3>
                        <p>Send the form, email or WhatsApp message — whichever suits you. A sentence or two about the business is enough to start.</p>
                    </div>
                    <div class="card">
                        <span class="card__index">02</span>
                        <h3>We reply</h3>
                        <p>Within one business day during working hours, we respond with questions or a proposed next step — no obligation, no jargon.</p>
                    </div>
                    <div class="card">
                        <span class="card__index">03</span>
                        <h3>We recommend</h3>
                        <p>Once we understand the need, we point you to the right division, package or consultation — whichever genuinely fits.</p>
                    </div>
                </div>
            </div>
        </section>

        <section class="section section--charcoal final-cta">
            <div class="container">
                <span class="eyebrow reveal" style="justify-content:center;">Prefer a direct conversation?</span>
                <h2 class="reveal">Chat With Us on WhatsApp.</h2>
                <p class="reveal">Questions about a project, pricing or whether we are the right fit — message us and we will respond during working hours.</p>
                <div class="hero__actions reveal" style="justify-content:center;">
                    <a href="https://wa.me/254796580516" target="_blank" rel="noopener noreferrer" class="btn btn--accent">Open WhatsApp</a>
                    <a href="/inquiry/" class="btn btn--light">Make an Inquiry</a>
                </div>
            </div>
        </section>
`,
});
