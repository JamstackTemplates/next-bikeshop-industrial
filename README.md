# Copper Cadence Cycles (`next-bikeshop-industrial`)

A brazed-copper and workshop-pegboard Next.js static website template for an independent bicycle shop
and service workshop. All sample business details are fictitious. This website is self-contained and
does not depend on the starter or portal repository at runtime.

Local development requires Node 24 or later and npm. To preview locally, run `npm ci` and `npm run dev`
from the repository root.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: work-stand hero, hanging tune-up tags, compact Lacing Wheel, e-bikes band, shop workflow, workshop board & `BicycleStore` JSON-LD |
| `/tune-ups/` | Full tune-up tags, Lacing Wheel + complete printed service sheet, parts-quote job ticket and FAQ |
| `/e-bikes/` | Interactive e-bike cutaway explorer, E-bike Service spec plate, Class 1–3 plates, battery care gauge and safety limits |
| `/workshop/` | Pegboard à la carte repair board, work-order steps, bike silhouettes and Find us with weekly hours |
| `/contact/` | Hosted Jamstacks support form when configured, visible email fallback and message checklist |
| `/404.html` | Dropped-chain static error page with tag links |

## Make it yours

| File | Owns |
| --- | --- |
| `site.config.json` | Public business `name` (used everywhere), `description`, `domain`, `timeZone` (`America/New_York`) and Jamstacks form settings |
| `content/business.ts` | Workshop `email`, `phone`, `address`, `locationNote`, weekly `hours` and `leadTimeDays` (most frequent owner edit) |
| `content/packages.ts` | Tune-up `packages` (`priceUsd`, `turnaroundDays`, `available`, `featured`, `includes`) and the 16 `checklistItems` |
| `content/repairs.ts` | À la carte `repairs` (`priceUsd`, `unit`, `available`, `note`) and `REPAIR_CATEGORIES` |
| `app/page.tsx`, `app/<route>/page.tsx` | Page-specific copy such as the hero headline, intros, FAQ answers and labels |
| `app/tailwind.input.css` | Brazed-copper & concrete colour tokens, pegboard/steel/ticket textures and print/motion rules |
| `components/art/*` | Bespoke inline SVG workshop artwork (no business-specific text) |
| `lib/structured-data.ts` | `BicycleStore` schema.org JSON-LD derived from `site.config.json`, `content/business.ts` and `content/packages.ts` |
| `app/sitemap.ts` | Public routes; update when adding a page |

### Common owner edits

- **Update workshop lead time:** edit `leadTimeDays` in `content/business.ts`. Both the hero tag chip and the Workshop board update automatically.
- **Change a tune-up price or pause a package:** edit `priceUsd`, `turnaroundDays` or `available` in `content/packages.ts`. Home tags, the Lacing Wheel hub, the `/tune-ups/` service sheet, the `/e-bikes/` spec plate and `OfferCatalog` JSON-LD all update from that single file.
- **Update or pause an à la carte repair:** edit `priceUsd`, `available` or `note` in `content/repairs.ts`. Unavailable repairs hang face-down on the pegboard with their `note` visible (and validation requires a `note` when `available` is `false`).
- **Rename the shop:** change `name` in `site.config.json`. The header head badge, footer badge, `<title>`, metadata and JSON-LD all read from it.
- **Hide optional details:** leave `phone`, `address.street`, `locationNote` or `hours` blank/empty in `content/business.ts` to hide those blocks cleanly.

## Appearance and fonts

The design pairs self-hosted OFL fonts installed via npm (`@fontsource/squada-one`,
`@fontsource-variable/chivo` and `@fontsource-variable/fira-code`) with Tailwind CSS v4 tokens in
`app/tailwind.input.css` for light, automatic-dark and explicit-dark modes using `jamstacks`'s
`ThemeProvider`, `ThemeScript` and `DarkModeToggle`.

Live open-now status (`components/open-badge.tsx`) runs only in the browser in `site.config.json`'s
IANA `timeZone` and refreshes every minute; static/no-JS output stays neutral. Same-day intervals
only: overnight hours fail validation.

## Public configuration

```json
{
  "name": "Business name",
  "description": "Public description",
  "domain": "next-business-minimal.jamstacks.net",
  "timeZone": "America/New_York",
  "jamstacks": { "siteId": "", "cdnUrl": "https://cdn.jamstacks.net" }
}
```

The starter itself leaves domain/timeZone unset. Gallery templates use their folder name plus
`.jamstacks.net`; customers replace the demo domain with their own. Do not invent canonical URLs when
the deployed address is unknown.

| Environment variable | Public build-time meaning |
| --- | --- |
| `JAMSTACKS_SITE` | Website ID; blank retains file default, absent ID gives email fallback |
| `NEXT_PUBLIC_JAMSTACKS_CDN_URL` | CDN asset base; default `https://cdn.jamstacks.net` |
| `NEXT_PUBLIC_SITE_DOMAIN` | Hostname overriding config domain |
| `SITE_TIME_ZONE` | IANA zone overriding config timeZone |
| `PAGES_BASE_PATH` | Project path such as `/preview`; blank for custom domain/root |
| `PAGES_BASE_URL` | Actual Pages origin and path; takes precedence for canonical URLs |
| `JAMSTACKS_ALLOW_LOCAL_CDN` | Explicit localhost-only testing opt-in; disallowed in Actions |

Copy .env.example to .env.local for Next.js local work. All listed values are public. Never add tokens,
SMTP credentials or publishing keys. Newer dependencies should stay within reviewed majors; update
package.json and package-lock.json together, then run the full checks.

## Contact contract

The real `<jamstacks-support-form>` host and one `{cdn}/sites/{siteId}/embed.js` bootstrap appear only
on Contact when configured. Without a site ID there is no embed host/request. Email remains visible
in either case. The hosted runtime owns name/email/message fields, validation, submission and results.
Never register the element locally, substitute a form or intercept submission. Contact navigation uses
full document loads via SiteLink because the runtime has no remount API. Copy must describe an enquiry,
not a confirmed booking/order/payment; no attachments or extra input fields.

For local Jamstacks development, configure an explicit local CDN URL and
`JAMSTACKS_ALLOW_LOCAL_CDN=1`; remote builds reject localhost. A locally loaded component does not prove
real message delivery. Test delivery separately against a configured site/backend.

## Checks and preview

```sh
npm run check
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

Tests cover config/provisioner compatibility, embed state, content rules, optional opening hours,
and structured-data escaping. Typecheck uses Next's generated route types.
When changing the Contact integration, base paths or canonical URLs, check the exported HTML and
sitemap. Verify both configured and unconfigured Contact with the corresponding build settings.
Test light/dark at desktop and mobile widths, keyboard navigation, unknown routes, repeated Contact
navigation and any added browser interactions. Return to a normal build before capturing final assets.

## GitHub Pages deployment

`.github/workflows/pages.yml` uses npm ci, tests, typecheck and static export. It preserves Jamstacks'
`provisioning_id` dispatch input
and correlated run name. It builds pull requests without deploying, and publishes main/manual runs.
Configure Pages to use GitHub Actions. GitHub ignores a CNAME file for Actions deployments, so do not
add public/CNAME; the custom domain is a repository setting. The workflow sets it before building
when a `PAGES_ADMIN_TOKEN` secret is available (a fine-grained token with Administration and Pages
write access to the repository, e.g. as an organisation secret). The domain is the `SITE_DOMAIN`
variable, else site.config.json's `domain`, else `<repo-name>.jamstacks.net` for JamstackTemplates
repositories. Once the domain is set and its certificate is issued, a later deploy also enforces HTTPS.
Without the secret the step only prints a notice; set the custom domain and HTTPS in Settings → Pages.
DNS is managed separately; for template demos the CNAME targets `jamstacktemplates.github.io`.

## Content Security Policy

A host-level CSP must permit same-origin Next.js scripts/assets, the inline theme bootstrap (using an
appropriate hash/nonce policy), the configured Jamstacks CDN scripts/assets and the published form's
API connection origin. Derive actual directives from the deployed component. Optional maps require
`frame-src https://www.google.com`. Apply CSP at the host; static export cannot set response headers
through a running Next.js server. Do not put private credentials into CSP or relax policies blindly.

## Publishing assets and structure

`app/`, `components/`, `content/`, `lib/` and `types/` are the website. `scripts/` includes static
preview and verification, `tests/` covers customer behavior, and `.github/` supplies deployment.
`jamstacks/` is removable gallery-only source metadata. Ordinary builds, tests and Pages work after
it is deleted. To publish a gallery template, create [its manifest](jamstacks/README.md) and capture
genuine screenshots before running its separate publishing test:

```sh
node /home/mythz/src/mythz/jamstacks.net/tools/template-screenshots/capture.mjs \
  --template /path/to/next-type-style --modes light,dark --executable /usr/bin/chromium
node --test jamstacks/config.test.mjs
```

Before publication: replace neutral content and shell; validate industry data/schema and all links;
choose licensed fonts; verify both themes/base-path/embed states; create a neutral 1200×630 public/og.png
from the finished design and wire metadata; replace the icon; generate gallery captures and validate;
confirm domain/Pages settings and HTTPS; remove `plan/` and `.claude/skills/` after review. The website must not import or
link the planning folder. No stock screenshot or OG image is supplied as if it were final.
