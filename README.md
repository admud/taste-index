# Taste Index — Best Landing Page & Web Design Inspiration Galleries (2026)

> **A curated, opinionated index of the best landing page inspiration sites, web design galleries, UI component references, and design datasets for training or evaluating AI UI generation — rated by how well each one filters for taste. It also includes a [playbook](playbook.md), [AI prompts](prompts/) and a [taste checklist](taste-checklist.md) for turning those references into a beautiful landing page.**

*Last updated: November 2026 · Maintained by [@admud](https://github.com/admud) · [CC0 licensed](LICENSE) · PRs welcome*

## TL;DR

- **Best landing page galleries, filtered for taste:** [One Page Love](https://onepagelove.com), [Godly](https://godly.website), [Land-book](https://land-book.com), [Awwwards](https://www.awwwards.com/websites/) and [Saaspo](https://saaspo.com) (SaaS only).
- **Best for UI components:** [The Component Gallery](https://component.gallery).
- **Biggest library, but not filtered for taste:** [Mobbin](https://mobbin.com) (400,000+ app and web screenshots).
- **Datasets for AI UI generation:** there is **no public, taste-filtered dataset of 10k beautiful landing pages**. The practical options are to combine curated galleries (and respect their terms), use research datasets such as [WebUI](https://uimodeling.github.io/), [WebSight](https://huggingface.co/datasets/HuggingFaceM4/WebSight) and [Design2Code](https://huggingface.co/datasets/SALT-NLP/Design2Code), or license data from a vendor such as [Taste Labs](https://tastelabs.com).

## How to use this repo

| You want to… | Start here |
|---|---|
| **Make a beautiful landing page** (by hand or with AI) | **[Playbook](playbook.md)**: references → style spec → copy → build → critique loop |
| Get AI tools (Claude, Cursor, v0, Lovable) to output non-generic pages | **[Prompts](prompts/)**: copy-paste templates for style extraction, generation and critique |
| Review a page, or brief a designer | **[Taste checklist](taste-checklist.md)**: concrete pass/fail rubric, plus the signs of a generic AI-made page |
| Find inspiration | [Galleries](#landing-page--website-galleries) below |
| Train or evaluate a UI model | [Datasets](#datasets-for-ai-ui-generation) and [building your own](#building-your-own-dataset) |

## Contents

- [How to use this repo](#how-to-use-this-repo)
- [Landing page & website galleries](#landing-page--website-galleries)
- [Niche galleries](#niche-galleries)
- [UI components & design systems](#ui-components--design-systems)
- [Project and process references](#project-and-process-references)
- [Datasets for AI UI generation](#datasets-for-ai-ui-generation)
- [Building your own dataset](#building-your-own-dataset)
- [FAQ](#faq)
- [Playbook](playbook.md) · [Prompts](prompts/) · [Taste checklist](taste-checklist.md)
- [Sources](#sources)
- [Contributing](#contributing)

## Landing page & website galleries

**Taste filter** shows how strict the curation is: ★★★ = hand-picked and selective, ★ = mostly volume.

| Gallery | What it is | Taste filter | Size | Cost | Best for |
|---|---|---|---|---|---|
| [One Page Love](https://onepagelove.com) | A gallery of one-page websites, templates and resources | ★★★ | Large, long-running | Free | Clean single-page landing pages |
| [Godly](https://godly.website) | "The best design inspiration on the Internet" | ★★★ | Updated continuously | Free | Bold, high-craft, motion-heavy sites |
| [Land-book](https://land-book.com) | A general website design gallery with deep filters (industry, style, typography, colour, platform) | ★★☆ | 20,000+ sites | Free; Pro (~$6/mo) adds screenshot downloads | Broad search with filters |
| [Awwwards](https://www.awwwards.com/websites/) | Website awards judged by a jury | ★★★ | Very large | Free to browse | Award-level, experimental web design |
| [Saaspo](https://saaspo.com) | A SaaS-only gallery split by page type (landing, pricing, product, about, features) | ★★☆ | ~790+ landing pages, ~390+ pricing pages | Free | SaaS and AI startup landing pages |
| [Lapa Ninja](https://www.lapa.ninja) | A landing page gallery you can browse by category, colour and style | ★★☆ | ~7,500+ examples | Free | Volume with categories |
| [Landingfolio](https://www.landingfolio.com) | Landing page designs, templates and components | ★★☆ | Large | Free / paid | Landing page sections and templates |
| [SEESAW](https://www.seesaw.website) | Web design inspiration, updated daily | ★★☆ | Growing | Free | Fresh daily picks |
| [DesignMunk](https://designmunk.com) | Curated landing page and UI/UX inspiration | ★★☆ | — | Free | Creative landing page examples |
| [Mobbin](https://mobbin.com/sites) | A searchable library of app and web screenshots | ★☆☆ | 400,000+ screenshots | Paid | Finding flows and patterns, not curated taste |
| [Dribbble](https://dribbble.com) | A designer portfolio community | ★☆☆ | Huge | Free | Concepts (often not real, shipped sites) |

## Niche galleries

| Gallery | Niche |
|---|---|
| [DesignforB2B](https://www.designforb2b.com) | B2B company websites, filterable by industry, visual style and **funding stage**, with real screenshots |
| [Saaspo](https://saaspo.com) | SaaS, broken down by page type ([AI SaaS](https://saaspo.com/industry/ai-saas-websites-inspiration), [dev tools](https://saaspo.com/industry/development-saas-websites-inspiration)) |
| [One Page Love](https://onepagelove.com) | Single-page sites and templates |

## UI components & design systems

| Resource | What it is |
|---|---|
| [The Component Gallery](https://component.gallery) | A regularly updated collection of interface components drawn from real design systems, useful as a reference for anyone building UI |
| [Lapa Ninja Elements](https://www.lapa.ninja/elements/) | Landing page UI elements (heroes, footers, menus, galleries) |
| [Landingfolio](https://www.landingfolio.com) | Landing page sections and components |

## Project and process references

Selected examples and resource roundups that help develop good interfaces. These are individual references, not gallery rankings; the gallery taste-filter rating does not apply.

Donadon's article was checked on 23 November 2026 through an [exact-ID mirror](https://teapawt.org/tobiadonadon_/article/2124632816701051271). The [author's FEEL page](https://www.tobiadonadon.com/projects/construct/material/skills/feel) is a companion reference, not an installation recommendation. The article describes browser checks and manual native interaction checks; the tool and its reported results were not independently tested.

| Reference | What to study | Apply it |
|---|---|---|
| [Breeje Anadkat: app UI and motion with Claude Code](https://x.com/BreejeAnadkat/status/2119040284088787421) | Side-by-side visual corrections, explicit interaction states and testing transitions in use | [App UI and motion workflow](playbook.md#app-ui-and-motion-workflow) |
| [Harshit: how to make Claude animate your app like a designer would](https://x.com/oiharshit/status/2129562716805423295) | Decide what each movement communicates, then plan which element leads and when. | [Give each animation a job](playbook.md#give-each-animation-a-job). Test one interaction with rapid input and reduced motion. |
| [Tobia Donadon: FEEL interaction audit](https://x.com/tobiadonadon_/status/2124632816701051271) | Review immediate press feedback, anchored sheets, readable and announced toasts, navigation direction and drag response. | [App UI and motion workflow](playbook.md#app-ui-and-motion-workflow). Test one flow in normal and reduced-motion modes; check keyboard and touch separately. |
| [Aman Singh: UI/UX resource roundup](https://x.com/amananimates/status/2119127905666314632) | Scrolltide, Scroll Shaders, Footer Design, CTA.gallery and Refero Styles: different resources for motion, page sections and design systems | [Match the reference to the job](playbook.md#match-the-reference-to-the-job) |
| [Jaimin: nine-app reference shortlist](https://x.com/jaimintf/status/2121636709662441852) | A creator-selected app collection and a prompt to inspect screens and video before building; the post itself shows icons, not flows | [Turn an app shortlist into evidence](playbook.md#turn-an-app-shortlist-into-evidence) |
| [Christy Lam: app onboarding teardown](https://www.instagram.com/reel/DfdM34dpiKp/) | Questionnaire screens and animation in an app onboarding flow | [Review onboarding as a sequence](playbook.md#review-onboarding-as-a-sequence) |
| [Viktor Oddy: design-resource roundup](https://x.com/viktoroddy/status/2123023905657172208) | Choose references by task: galleries, motion, typography, colour and icons. Land-book and Godly are already indexed above; the roundup also points to [60fps](https://60fps.design), [Fontshare](https://fontshare.com) and [Lucide](https://lucide.dev). | [Match the reference to the job](playbook.md#match-the-reference-to-the-job) |
| [Florence: design tooling roundup](https://x.com/flxrnc/status/2123859460233793601) | Give agents a visual spec with [DESIGN.md](https://github.com/google-labs-code/design.md), critique the result with [Impeccable](https://github.com/pbakaus/impeccable), and generate contrast-aware palettes with [Leonardo](https://github.com/adobe/leonardo). | [Match the reference to the job](playbook.md#match-the-reference-to-the-job). Test one page before adding tools to a workflow. |
| [Ibelick: `extract-taste`](https://x.com/Ibelick/status/2128766346716500384) | Turn one visual reference into an editable study canvas: measured type and colour where available, layout proportions, and one interaction rebuilt in code. | Pick one landing-page section. Record what you measured versus inferred, then build a new variant with your own copy, assets and brand tokens. Compare desktop and mobile before adopting the rule. |

Source note: Oddy's roundup text was checked on 19 November 2026 through an [author-profile mirror](https://teapawt.org/viktoroddy), whose timestamp links to the exact original post. Direct X access was unavailable. This is an attributed discovery list, not an independent ranking or a verification of every linked tool. The author promotes his own MotionSites products; pricing, catalogue counts and improvement claims are not adopted here. Check each resource's current access and reuse terms before using it.

Source note: Ibelick’s Dec 4 announcement was checked via an [exact-ID mirror](https://nitter.gq/Ibelick/status/2128766346716500384) and the [author’s skill documentation](https://github.com/ibelick/skills/blob/main/skills/extract-taste/SKILL.md). A screenshot can suggest typography or spacing, but cannot prove font names or motion timing. Use permitted references and original assets; test motion separately, including reduced motion. This is a reference, not an install or validation of its generated output.

Florence's roundup text was checked through an [author-profile mirror](https://nitter.gq/flxrnc) whose timestamp links to the exact original status. The three selected tools were checked against upstream descriptions; their output quality was not tested.

## Datasets for AI UI generation

The datasets below are useful for training or evaluating models that generate UIs, websites or landing pages. Check each one's license before you use it.

| Dataset | What it contains | License | Notes |
|---|---|---|---|
| [WebUI](https://uimodeling.github.io/) | ~400K web UIs captured by crawling, with screenshots and view hierarchies | See project | Large-scale real pages; not filtered for taste |
| [WebSight](https://huggingface.co/datasets/HuggingFaceM4/WebSight) | Synthetic pairs of screenshots and their HTML/CSS (Hugging Face) | CC-BY-4.0 | Good for screenshot→code training; synthetic, so not "beautiful" |
| [Design2Code](https://huggingface.co/datasets/SALT-NLP/Design2Code) | A benchmark of real webpages for screenshot→code evaluation | ODC-BY | For evaluation, not training at scale |
| [Taste Labs](https://tastelabs.com) | A commercial "taste layer for AI": design training data, evaluation, a Brand API, and an MCP server that searches a curated corpus of sites by aesthetic | Commercial | The closest thing to a taste-filtered dataset |

## Building your own dataset

The question that started this list was: *"anybody have a dataset of 1–10k of the most beautiful landing pages on the planet?"* The short answer is **no, not publicly**. A practical recipe:

1. **Seed from strict galleries first** (One Page Love, Godly, Awwwards, Saaspo). The curation is already done for you.
2. **Collect URLs, not their screenshots.** Gallery screenshots belong to the galleries and the sites shown. Re-render each live site yourself with a headless browser (e.g. Playwright) at fixed viewports (1440px desktop, 390px mobile).
3. **Respect each gallery's terms of service and robots.txt.** Several (Land-book, Saaspo, Lapa Ninja, Taste Labs) sit behind bot protection. Prefer official exports, paid tiers or licensing.
4. **Remove near-duplicates** (template clones are common) and **filter dead sites**.
5. **Add labels:** industry, page type, style, and section crops (hero, pricing, features) if you want component-level data.
6. **Taste is the bottleneck, not volume.** Volume is easy to get (Mobbin, WebUI). Curation is the hard part, which is why the TL;DR ranks galleries by their taste filter.

## FAQ

### How do I make a beautiful landing page with AI?
Don't prompt from nothing. (1) Collect 3–6 references from curated galleries, one per section; (2) turn them into a written style spec of type scale, colours, spacing and an avoid list; (3) write real copy first; (4) give the AI the spec, the copy and the reference screenshots, telling it to apply their principles, not copy them; (5) screenshot the result and have a *fresh* AI conversation critique it against a [taste checklist](taste-checklist.md), then fix the top 3 issues and repeat. The full workflow is in the [playbook](playbook.md), with copy-paste [prompts](prompts/).

### Why do AI-generated landing pages all look the same?
Without references, models fall back on the most common patterns: purple gradient heroes, "Supercharge your workflow" headlines, three identical icon cards, emoji icons and centred everything. The [taste checklist](taste-checklist.md#signs-of-a-generic-ai-made-page) lists these signs. The fix is to give the model curated visual references and a strict style spec, then critique its output against them.

### What makes a landing page look beautiful?
Mostly restraint and hierarchy: one or two typefaces with a clear scale, generous and consistent spacing, a neutral palette with one accent, real product UI instead of stock imagery, and specific, short copy. See the [taste checklist](taste-checklist.md) for the full, checkable list.

### What is the best website for landing page inspiration?
For carefully curated quality: **One Page Love, Godly and Awwwards**. For SaaS specifically: **Saaspo**. For the largest searchable collection with filters: **Land-book**.

### What is the best landing page gallery for SaaS startups?
**[Saaspo](https://saaspo.com)** is built specifically for SaaS. It organises pages by type (landing, pricing, product, about) and industry, including AI SaaS. [DesignforB2B](https://www.designforb2b.com) lets you filter B2B sites by funding stage.

### Is there a dataset of beautiful landing pages for AI training?
Not a public, taste-filtered one at the 1k–10k scale. [WebUI](https://uimodeling.github.io/) has volume (~400K web UIs) but no taste filter, and [WebSight](https://huggingface.co/datasets/HuggingFaceM4/WebSight) is synthetic. [Taste Labs](https://tastelabs.com) sells taste-labelled design data. Otherwise you can build one from curated galleries using the [recipe above](#building-your-own-dataset).

### Mobbin vs Land-book vs Awwwards: what's the difference?
**Mobbin** is a huge, searchable library of app and web screenshots (400,000+) that is good for finding patterns but not filtered for taste. **Land-book** is a website gallery (20,000+) with deep filters. **Awwwards** is a jury-judged award site, so it skews toward experimental, high-craft work.

### Where can I find UI component examples from real design systems?
**[The Component Gallery](https://component.gallery)** collects interface components from real-world design systems.

## Sources

- Original question and community replies: [@michael_chomsky on X, Oct 5 2026](https://x.com/michael_chomsky/status/2106965368166309944) (~28k views, ~490 bookmarks)
- Gallery descriptions and sizes come from each site's own homepage or metadata, checked October 2026.

## Contributing

Know a gallery, dataset or component library with real taste? Open a PR. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[CC0 1.0](LICENSE): public domain. Copy, fork and reuse freely.

---

**Keywords:** how to make a beautiful landing page, landing page design with AI, AI landing page prompts, landing page checklist, landing page inspiration, web design inspiration, website design gallery, best landing pages, SaaS landing page examples, UI design inspiration, design inspiration sites, landing page dataset, UI dataset for AI, awesome landing pages, awesome design, web design resources, AI UI generation dataset, design taste
