# Website audit and transformation

## Audit before implementation — 14 September 2026

Reviewed every source component, constants, entry point, styles, Tailwind/Vite/ESLint configuration, public assets, metadata, README and package scripts. The site is a single React page with hash navigation, Tailwind, Framer Motion, Lucide and EmailJS; no router or backend is present. Baseline lint and build pass. The production HTML and rendered browser content match source, including build hashes `index-lbZRnYC_.js` and `index-CPd1FqrO.css`. No material production/source divergence found.

Strengths: recognizable logo and navy/coral/teal identity, explicit contact details, functional EmailJS submission with validation and feedback, reusable section/card primitives, clear starting budgets, responsive grids. Preserve these and all existing section anchors.

Problems: repeated positioning across strategy, marketing, AI and payments; a fictional Build OS/live pipeline; overlapping animated hero panels; repeated card layouts; no audience choice or delivery method; anonymous build patterns presented as proof; 7.5 MB of illustrative portfolio PNGs; unsupported popular-package and SLA claims; comparison overlay lacks dialog semantics, focus management and Escape handling; social links point to `#`; favicon points to a missing file; no canonical, sitemap or robots; scroll reveals initially hide content. No verified customer names, project URLs, metrics, certifications or contractual support commitments supplied.

## Strategy and information architecture

Primary: We build the digital systems your business runs on.
Support: Help customers transact and teams operate with connected websites, apps and business systems.
Capabilities: Customer experiences, mobile, business systems, automation, integrations and practical AI.
Proof: Show existing build patterns honestly as illustrative examples until approved customer evidence is available. Explain engineering through a labeled conceptual architecture.
Conversion: Start a Project; secondary See Our Work.

Journey: Hero → operational problem → capability bento → growing business / enterprise audience selector → Discover, Architect, Design, Build, Launch, Improve → illustrative work → engineering approach → engagement options → project enquiry.

Retain React/Vite/Tailwind and component boundaries. Refactor Hero, About, Impact, Packages, CompareModal, Navbar, Contact, CaseStudies, Footer and shared primitives. Add Audience, Process, Engineering and SystemDiagram. Consolidate separate marketing add-ons into ongoing improvement. Keep `#addons` as a support anchor. Replace pricing labels with Launch, Growth, Platform, Enterprise. Retain published Launch/Growth/Platform price ranges as indicative USD budgets; scope enterprise individually. Quote and delivery/support terms require agreement.

## Business information still needed

Approved client names, actual product screenshots, public project links, permission to publish, project scope/technology and measured or confirmed qualitative outcomes. Current pricing approval, support terms, delivery capacity, infrastructure/security practices and any real certifications. Confirm social URLs before adding links. Existing company contact details are retained as supplied. Do not claim operational production infrastructure, guaranteed uptime or certifications from conceptual visuals.

## Implemented result and validation

- Refocused all visible messaging around business systems, with one primary project-enquiry action and two audience paths.
- Added modular capability illustrations, a keyboard-accessible audience tab interface, six delivery stages and an explicitly conceptual engineering diagram. Preserved old section anchors including `#addons`.
- Replaced the inaccessible comparison overlay with a native modal dialog, explicit focus wrapping, Escape dismissal, focus restoration and responsive comparison cards. Pricing data is shared between cards and comparison.
- Preserved EmailJS parameter names, required-field/email validation, submission feedback, company details, direct email/phone and encoded WhatsApp links. Failed submissions retain the visitor's message and offer direct email. No real test enquiry was sent.
- Kept the Dundaa logo and navy/coral/teal identity; reduced gradients and animation, strengthened typography, and made all content visible without scroll-triggered animations. Existing illustrative photos remain in public assets but are no longer downloaded by the page.
- Fixed favicon paths, added canonical URL, absolute social image URL/alt, updated title/description/Organization schema, added robots.txt, sitemap.xml and a no-JavaScript contact fallback. Removed placeholder social links.
- Added a skip link, semantic headings/landmarks, visible focus, accessible menu state, mobile menu Escape dismissal, reduced-motion support and corrected contrast after axe checks.

Validation: `npm run lint`, `npm run build`, and `git diff --check` pass. Playwright checked the development site and final production preview at 375, 768, 1440 and 1920 px. At each width: no horizontal overflow, no broken internal anchors or images, functional audience switching, keyboard controls, comparison focus trap/restoration and Escape dismissal. Mobile navigation open/close and anchor selection pass. Intercepted EmailJS success/failure, required validation and retained draft checks pass. Reduced motion check passes; no JavaScript runtime errors. Screenshots were reviewed across the requested sizes. Axe WCAG 2 A/AA and 2.1 AA reports zero violations on the page at each width and in the comparison dialog. Automated checks do not replace human assistive-technology testing.

Final production JavaScript is 234.47 kB (74.37 kB gzip), down from 373.74 kB (118.10 kB gzip), approximately 37% smaller. No application dependency was added. Production mail delivery remains dependent on the configured EmailJS account/template and was not exercised with a real email. No deployment was performed.
