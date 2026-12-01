# Website plan

This repository already contains the GitHub template files. To build this website, tell the coding
agent **`Implement plan/PLAN.md`**. The agent should read the
[build instructions](PROMPT_TEMPLATE.md) in this folder and the root [AGENTS.md](../AGENTS.md), then
implement the brief below.

## Business and audience

- Business and website purpose
  - **Copper Cadence Cycles** is an independent bicycle shop and service workshop. It does fixed-price
    tune-up packages, à la carte repairs and servicing for e-bikes. It serves commuters, weekend road and
    gravel riders, trail riders, families with kids' bikes and a growing number of e-bike and cargo-bike owners.
  - This is a **sample for the Jamstacks gallery**. Every detail is fictitious.
- Visitor priority
  - The first question the home page answers: *"What will a tune-up cost, what's included, and can you
    service my e-bike?"*
  - Primary action: **Send a workshop enquiry** (to `/contact/`). The secondary action is **Compare
    tune-ups** (to `/tune-ups/`).
- Business details (fictitious), each stored once in `content/business.ts`
  - Email: `workshop@coppercadence.example`
  - Phone: `(412) 555-0176`
  - Address: `2417 Smallman Street`, `Pittsburgh`, `PA`, `15222`, `US`. The location note says the shop is
    in the Strip District, a short ride from the Three Rivers Heritage Trail.
  - Hours: Mon closed. Tue–Fri 10:00–18:00. Sat 09:00–16:00. Sun 11:00–15:00. No day crosses midnight.
  - Time zone: `America/New_York` (also set as `timeZone` in `site.config.json`).
  - Workshop lead time: `3` (days until the next free stand slot, shown as "about N days"). This is the
    owner's most frequent edit.
- Public metadata
  - Meta description: "Compare tune-up packages, explain e-bike servicing, and take workshop enquiries."
  - Domain: `next-bikeshop-industrial.jamstacks.net`
  - schema.org type: `BicycleStore`, with `openingHoursSpecification`, `address`, `telephone`, `email`
    and an `OfferCatalog` of the tune-up packages (from `content/packages.ts`).
  - Template ID: `next-bikeshop-industrial` (type `bikeshop`, style `industrial`)
  - Gallery name: **Copper Cadence Cycles**
  - Gallery description: "A brazed-copper and workshop-pegboard theme for bike shops: a signature lacing
    wheel whose copper spokes tension up to show what each tune-up covers, packages as service tags
    hung on a handlebar rail, an explorable e-bike cutaway, an à la carte repair board on pegboard,
    live open-now hours, a workshop lead-time board and a Jamstacks contact component for workshop
    enquiries."

## Pages and content

Nav (compact, in this order): **Tune-ups**, **E-bikes**, **Workshop**, **Contact**. The header wordmark
links Home.

- Home `/`
  - Hero headline (one string, the single child of `Hero.Heading`): **"Bring it in rattling. Ride it out quiet."**
  - Hero introduction (one string): "Fixed-price tune-ups, honest repair quotes and proper e-bike servicing from a workshop that test-rides every bike before it goes home."
  - Primary action "Send a workshop enquiry"; secondary "Compare tune-ups".
  - Sections in order:
    1. Hero: work-stand scene, with an open-now stamp and the lead-time chip.
    2. "Pick your tune-up": the four packages as service tags on a handlebar rail, linking to `/tune-ups/`.
    3. "What's in the tune": the Lacing Wheel comparator (signature), in compact form.
    4. "E-bikes welcome on the stand": a dark band with the e-bike cutaway and three short facts, linking to `/e-bikes/`.
    5. "How a bike moves through the shop": four steps (Enquire, Drop off, On the stand, Test ride and pick up) as a chain-link timeline.
    6. "Workshop board": lead time, today's hours with the open-now stamp, and the "Find us" location block.
    7. Closing CTA band: "Tell us what it's doing." with the primary action.
- Tune-ups `/tune-ups/` (nav "Tune-ups")
  - Purpose: compare the packages side by side and set clear expectations about parts and turnaround.
  - Sections: PageHead "Tune-up packages" → the four service tags in full detail → the full Lacing Wheel
    comparator with the complete "service sheet" table → "Parts are extra, and we ask first" (carbon-copy job
    ticket explaining that parts are quoted before fitting) → short FAQ (turnaround, what if more is wrong,
    do I need an appointment) → CTA.
- E-bikes `/e-bikes/` (nav "E-bikes")
  - Purpose: explain what e-bike servicing involves and what to send in an enquiry.
  - Sections: PageHead "E-bike servicing, explained" → e-bike cutaway explorer (motor, battery, display,
    torque sensor, brakes, chain and cassette) → E-bike Service package spec plate (reads from the
    `ebike-service` package) → "Three classes, one stand": Class 1, 2 and 3 explained on three stamped plates →
    "Battery care between services" (five tips on a charge gauge) → "What we don't do" on a hazard-striped panel
    (we don't open, rebuild or re-cell battery packs; we don't remove speed limiters; some motor brands keep
    diagnostics dealer-only, so name your motor make in your message) → CTA.
- Workshop `/workshop/` (nav "Workshop")
  - Purpose: à la carte repair prices, how a job runs, what bikes are worked on, and where and when to find the shop.
  - Sections: PageHead "The workshop" → "Repair board" (à la carte prices on pegboard, grouped by category,
    with unavailable items shown as tags turned face-down with a note) → "On the stand" (the four steps in full)
    → "What we work on" (a row of bike silhouettes: road, gravel, mountain, commuter, cargo, kids, e-bike)
    → "Find us" (address, hours list, open-now stamp, map link, location note) → CTA.
- Contact `/contact/` (nav "Contact"): see Contact below.
- 404: "This page dropped its chain." with the dropped-chain art and links to Home, Tune-ups and Contact.

### Core content

`content/packages.ts`: tune-up packages and the checklist they reference. The owner most often edits
`priceUsd`, `turnaroundDays` and `available`.

- `checklistItems`: `{ id, label, group }`. `group` is one of `safety | brakes | drivetrain | wheels | contact-points | electrical`.

  | id | label | group |
  | --- | --- | --- |
  | `bolt-torque` | Bolt check to torque spec | safety |
  | `tire-pressure` | Tire inspection and pressure set | safety |
  | `test-ride` | Workshop test ride | safety |
  | `brake-inspect` | Brake pad and rotor inspection | brakes |
  | `brake-adjust` | Brake adjustment and centering | brakes |
  | `chain-wear` | Chain wear measurement | drivetrain |
  | `gear-index` | Gear indexing and limit screws | drivetrain |
  | `drivetrain-clean` | Drivetrain degrease and lube | drivetrain |
  | `drivetrain-strip` | Full drivetrain strip and ultrasonic clean | drivetrain |
  | `cables-replace` | New shift and brake cables (labor) | drivetrain |
  | `wheel-true` | Wheel true and spoke tension | wheels |
  | `hub-bearings` | Hub bearing check and adjust | wheels |
  | `bearing-service` | Headset and bottom bracket service | contact-points |
  | `frame-clean` | Frame clean and inspection | contact-points |
  | `motor-diagnostics` | Motor diagnostics and error log | electrical |
  | `battery-health` | Battery health and connector check | electrical |

- `packages`: `{ id, name, priceUsd (whole USD), turnaroundDays, summary, bestFor, includes: checklist id[], ebikeReady: boolean, available: boolean, featured: boolean }`

  | id | name | priceUsd | turnaroundDays | includes | ebikeReady | featured |
  | --- | --- | --- | --- | --- | --- | --- |
  | `safety-check` | Safety Check | 49 | 1 | bolt-torque, tire-pressure, test-ride, brake-inspect, chain-wear | true | false |
  | `shop-tune` | Shop Tune | 109 | 2 | Safety Check items + brake-adjust, gear-index, drivetrain-clean, wheel-true, hub-bearings | false | true |
  | `full-overhaul` | Full Overhaul | 289 | 4 | Shop Tune items + drivetrain-strip, cables-replace, bearing-service, frame-clean | false | false |
  | `ebike-service` | E-bike Service | 159 | 3 | Shop Tune items + motor-diagnostics, battery-health | true | false |

  - Summaries: Safety Check "A once-over before a big ride or after a winter in the shed." Shop Tune
    "Our everyday service: shifting crisp, brakes sharp, wheels straight." Full Overhaul "Stripped,
    cleaned and rebuilt, with new cables throughout." E-bike Service "Everything in the Shop Tune, plus
    the motor, battery and electrics."
  - bestFor: "Riders in a hurry", "Most bikes, once or twice a year", "High-mileage and neglected bikes", "Any pedal-assist bike".
  - Validate: unique IDs; every `includes` ID exists; prices are positive whole numbers below 1000; turnaround
    is 1–14; exactly one `featured`; each package's `includes` has no duplicates; an unavailable package
    still renders, marked "Not taking bookings right now". A failure names the package and field.

`content/repairs.ts`: the à la carte repair board. The owner most often edits `priceUsd` and `available`.

- Fields: `{ id, name, category: 'wheels-tires' | 'brakes' | 'drivetrain' | 'e-bike' | 'suspension', priceUsd (whole USD, "from" price), unit?: 'per wheel' | 'per brake' | 'each', available: boolean, note?: string }`. An unavailable item requires a `note`.

  | id | name | category | priceUsd | unit | available | note |
  | --- | --- | --- | --- | --- | --- | --- |
  | `flat-fix` | Flat repair with new tube | wheels-tires | 15 | per wheel | true | Tube included |
  | `tire-install` | Tire install | wheels-tires | 15 | per wheel | true | |
  | `tubeless-setup` | Tubeless setup | wheels-tires | 35 | per wheel | true | Sealant included |
  | `wheel-true` | Wheel true | wheels-tires | 30 | per wheel | true | |
  | `spoke-replace` | Spoke replacement | wheels-tires | 25 | each | true | Includes re-true |
  | `brake-adjust` | Brake adjustment | brakes | 20 | per brake | true | |
  | `brake-bleed` | Hydraulic brake bleed | brakes | 45 | per brake | true | |
  | `pad-install` | Brake pad install | brakes | 15 | per brake | true | |
  | `chain-install` | Chain install | drivetrain | 15 | each | true | |
  | `hanger-align` | Derailleur hanger alignment | drivetrain | 20 | each | true | |
  | `cable-replace` | Cable and housing replacement | drivetrain | 25 | each | true | |
  | `bb-install` | Bottom bracket install | drivetrain | 40 | each | true | |
  | `ebike-diagnostic` | E-bike diagnostic | e-bike | 45 | each | true | Credited toward an E-bike Service |
  | `firmware-update` | Firmware update | e-bike | 25 | each | true | Where the motor maker allows it |
  | `fork-lower-service` | Fork lower service | suspension | 95 | each | false | Paused until our suspension bench is back in spring |

  - Validate: unique IDs, known categories, positive whole prices below 1000, and a note on every unavailable
    item. Failures name the item ID.

- Hours live in `content/business.ts` as a weekly schedule (`{ day, opens, closes }[]`, with closed days omitted
  or flagged). Validation rejects `closes <= opens`, malformed times and duplicate days.
- Prices are always USD and formatted at runtime from `priceUsd`. Price lines read "from $45" for repairs
  and "$109" for packages.

### Contact

- Purpose: workshop enquiries, such as asking about a tune-up, an e-bike service, a repair quote or a drop-off slot.
- The form is the hosted Jamstacks support form with name, email and message only. Contact copy suggests
  what to include in the message:
  - your bike's make, model and rough year
  - for e-bikes, the motor make and any error code on the display
  - the package or repair you're asking about
  - what it's doing (noises, slipping gears, soft brakes)
  - the days you could drop it off
- The public email `workshop@coppercadence.example` is always visible, beside the form and as the fallback
  when no form ID is configured. The phone is shown when set.
- Wording rule: drop-off slots, repairs and quotes are **enquiries**. Copy says the workshop "will reply to
  confirm a drop-off slot and price". It never says "booked", "reserved" or "confirmed", and it never implies
  that payment is taken.

## Design and behavior

### Visual direction: "Brazed copper and the work stand"

- Concept: the back of a working bike shop. There's a pegboard wall of tools, a repair stand clamping a
  frame with brazed copper lugs, manila service tags tied to handlebars with string, a chalk lead-time board,
  and the stamped metal head badge on a head tube. Surfaces read as raw concrete, perforated pegboard and
  brushed steel, and copper is the hero metal. The layout is asymmetric and workbench-like: wide rails and
  boards that content hangs from, rather than boxed cards.
- Fonts (all OFL, installed via npm):
  - Display: **Squada One** (`@fontsource/squada-one`). Square-cut and condensed like stamped frame decals,
    used for headings, the wordmark and big numerals.
  - Body: **Chivo** (`@fontsource-variable/chivo`).
  - Mono: **Fira Code** (`@fontsource-variable/fira-code`) for prices, torque-style specs, job-ticket
    numbers and the lead-time board.
- Palette

  | token | light | dark |
  | --- | --- | --- |
  | `bg` (concrete) | `#EEE9E1` | `#16181A` (anodised black) |
  | `surface` | `#F8F5EF` | `#202326` |
  | `surface-raised` / pegboard | `#DDD4C6` | `#2A2E31` |
  | `ink` | `#1D1B19` | `#EEE7DC` |
  | `muted` | `#57514A` | `#ABA397` |
  | `line` | `#CBC2B5` | `#3A3F43` |
  | `primary` (copper, white text) | `#9A4A22` | `#A9532A` |
  | `primary-hover` | `#7C3A19` | `#8C4321` |
  | `copper-bright` (art highlight, accent text on dark) | `#C8703F` | `#D98A5B` |
  | `patina` (verdigris accent) | `#2E6B62` | `#5FA597` |
  | `steel` | `#5E6A6E` | `#8C979B` |
  | `tag` (manila) | `#E8D6A8` | `#CDB98A` (dark ink text on it in both modes) |
  | `hazard` | `#E0A526` | `#E0A526` |

  The primary copper carries white button text in both modes (about 6.2:1 light, 5.5:1 dark).
- Textures: concrete speckle (an SVG noise filter at low opacity) on the page background, a pegboard
  hole pattern (a CSS radial-gradient grid) on boards, brushed-steel hatching on the header and footer,
  and a thin chain-link rule between major sections. Dark mode keeps every texture, retuned: holes are
  lighter than the board, and copper glows slightly brighter.
- Header: a brushed-steel bar. The wordmark is a stamped **head-badge plate** (a rounded shield outline with
  rivets) holding the live `config.name` as HTML text. Long names wrap to two lines inside the plate,
  which grows; nothing is set on a curve. Nav links get a copper underline like a cable stop. The dark toggle
  sits at the end.
- Footer: a pegboard panel with the head badge, the address, hours and email from `content/business.ts`,
  the nav, and a row of small tool icons.
- PageHead: a large Squada One title over a chainring motif cropped off the right edge, with a short
  intro and a thin chain-link rule underneath.
- Signature element: **the Lacing Wheel**. It is a large bicycle wheel drawn in SVG, with a copper rim, a
  steel hub and 16 spokes, one per checklist item, each labelled around the rim by group. Choosing a package
  (buttons styled as service tags) tensions its included spokes: they turn copper and straighten from a
  slack, slightly bowed grey line. A centre hub label shows the package's price and turnaround. Hovering or
  focusing a spoke highlights its checklist row. It appears compact on Home and full-size with the
  service sheet on `/tune-ups/`.

### Artwork

Shared drawing style: flat-fill inline SVG with a uniform ink stroke (2px at 1x, `vector-effect:
non-scaling-stroke`), palette fills only, copper parts with one lighter highlight band, light 45° hatching
for brushed steel, and no gradients beyond that highlight band. Art uses `currentColor`/CSS variables so
dark mode recolours it rather than inverting it. Art contains **no business-specific text**. Any lettering
is generic ("SERVICE", "No. 07", "OPEN") or abstract tick marks.

1. **Work-stand hero scene.** A repair stand clamps a lugged steel frame with copper lugs and the front
   wheel off. Behind it is a pegboard wall hung with a spoke wrench, tire levers, a torque wrench, hex keys
   and a coil of cable housing. A manila service tag on string hangs from the handlebar, printed "SERVICE".
   The head tube carries a blank head-badge plate. The composition is built in layers so it crops cleanly from
   1440px wide down to a 390px band.
2. **Lacing Wheel** (signature). As described above. Spokes are separate paths so they can animate.
3. **Service tag.** A manila tag with a reinforced eyelet and a string loop, used as the card shape for
   packages, the hero lead-time chip and the package selector buttons. Text on the tag is live HTML.
4. **Handlebar rail.** A drop bar wrapped in bar tape, stretched horizontally, that the tags hang from.
5. **Chain-link divider.** A repeating horizontal chain (a CSS mask from an SVG tile), with one copper link.
6. **Chainring motif.** A large 5-arm chainring with teeth, cropped, for PageHeads.
7. **E-bike cutaway.** A side-on e-bike with a mid-drive motor and down-tube battery shown in cutaway, a bar
   display, torque sensor, brake rotors and cassette. It has six numbered hotspot circles (numbers only).
8. **Charge gauge.** A five-segment battery gauge, one segment per battery-care tip.
9. **Bike silhouettes.** Road, gravel, mountain, commuter, cargo, kids and e-bike, in matching line weight.
10. **Icon set** (24px): tire lever, spoke wrench, torque wrench, chain tool, hex key, cable cutter, battery,
    clock, pin. Used for repair categories, steps and footer.
11. **Stamped plate frame.** A riveted rectangular plate used for e-bike class plates and the E-bike Service
    spec plate.
12. **Hazard panel border.** Diagonal hazard stripes in `hazard` and ink.
13. **Head-badge plate.** A rivetted shield outline for the wordmark, with no lettering in the SVG.
14. **Open-now stamp.** A round rubber-stamp outline with a tick ring. The status word ("Open now" or "Closed")
    is live HTML text.
15. **404 dropped chain.** A chainring and rear derailleur with the chain slipped off and hanging in a loop
    to the floor, and a tire lever lying nearby.
16. **OG image** (`public/og.png`, 1200×630, generated from SVG). The work stand and the Lacing Wheel
    side by side on concrete and pegboard, with **no text at all**.

### Page compositions

- **Home**
  1. Hero. At 1440px: a split layout, with the headline in Squada One (~96px) on the left over concrete, the
     intro, the copper "Send a workshop enquiry" button and a ghost "Compare tune-ups" link, then a lead-time
     tag chip ("Next free stand: about 3 days") and the open-now stamp. On the right, the work-stand scene
     fills to the viewport edge and overlaps the header rule. The component splits the headline on sentences:
     the first sentence is ink and the last is copper on its own line. At 390px: header with the head badge
     and menu button, then a 200px band of the work-stand art cropped to the frame and tag, then the headline
     (~44px), intro and a full-width primary button, all within the first 844px screen.
  2. Pick your tune-up. A full-bleed pegboard band. The handlebar rail spans the width and the four packages
     hang from it as service tags at slightly different string lengths and tilts (straightened under
     reduced motion), each with name, price, turnaround and best-for. The featured Shop Tune hangs lowest
     with a copper eyelet. At 390px the rail becomes a horizontally scrollable strip with snap points, and
     the tags remain keyboard-reachable links.
  3. What's in the tune. An asymmetric two-column layout: the compact Lacing Wheel on the left, the tag-style
     package selector and the checklist for the selected package on the right. Plain concrete background.
  4. E-bikes welcome on the stand. A full-bleed dark steel band in both modes. The e-bike cutaway runs wide,
     with three oversized mono numerals (01–03) carrying short facts, and a link to `/e-bikes/`.
  5. How a bike moves through the shop. A horizontal chain with four enlarged links, each holding a step
     number and title, with a sentence beneath. It stacks vertically at 390px with the chain running down
     the left edge.
  6. Workshop board. A dark slate board with chalk-style mono text for the lead time, today's hours and
     the open-now stamp. Beside it, a pegboard "Find us" panel holds the address and the location note.
  7. A closing copper CTA band with a cropped chainring watermark.
- **Tune-ups**: PageHead → the four tags at full size in a staggered row (stacked at 390px) with
  everything included listed on each tag → full Lacing Wheel beside the **service sheet**, a real
  `<table>` styled as a printed workshop checklist with ticks per package and the selected column
  highlighted → a carbon-copy job ticket (blue-grey ruled paper, a slight offset shadow, ticket "No. 07")
  explaining parts quotes → the FAQ as `<details>` rows separated by chain-link rules → CTA.
- **E-bikes**: PageHead → cutaway explorer (art on the left, numbered hotspots, and on the right a
  panel listing the six parts in a numbered list) → E-bike Service spec plate (riveted plate with price,
  turnaround, inclusions) → three class plates in a row, stamped "1", "2", "3" → charge gauge with five
  tips beside each segment → hazard-striped "What we don't do" panel → CTA.
- **Workshop**: PageHead → the Repair board, a full-bleed pegboard with category columns. Each repair is a
  small hanging price tag (name, "from $X", unit). Unavailable repairs hang face-down in a darker shade
  with their note visible → "On the stand" as a vertical work-order with large numerals and icons →
  bike silhouettes in a single row on a steel shelf line (wrapping at 390px) → Find us block with address,
  weekly hours table, open-now stamp and an OpenStreetMap link → CTA.
- **Contact**: PageHead "Workshop enquiries" → two columns: on the left, the hosted form host sitting on
  a clipboard-style panel (or the email fallback); on the right, a manila tag titled "Put this in your message"
  with the checklist above, plus the visible email, phone and hours → the enquiry wording note in small print.
- **404**: dropped-chain art large on concrete, the heading, a short line and three links styled as tags.

### Design for replaceable copy

- The hero headline is the single string child of `Hero.Heading`. The sentence split and copper styling
  are derived in the component, which handles one sentence (all ink) or three or more (only the last is
  copper). The introduction is likewise one string.
- The name is read from `site.config.json` everywhere: the header head-badge, footer badge, `<title>`,
  metadata and structured data. No artwork carries it. Badge plates and stamps are live HTML over SVG.
- Email, phone, address, hours and lead time live once in `content/business.ts`. No page prose repeats them.
- Location words ("Strip District", "Three Rivers Heritage Trail", "Pittsburgh") appear only in the "Find us"
  block's location note and in the address fields. The note is one documented string field,
  `business.locationNote` ("In the Strip District, a short ride from the Three Rivers Heritage Trail."),
  which both Home and Workshop read and which renders nothing when blank. There's no hand-drawn local map.
- Lengths: the head badge, footer and hero must hold a 12-character name and a 45-character name, a
  one-sentence and a three-sentence headline, and a short or long address, at 390px and 1440px.
- A blank phone hides its line and its `tel:` link. A blank address hides the Find us address and the map
  link, and the structured data omits it. Empty hours hide the open-now stamp and the hours table.

### Interactions

- **Lacing Wheel comparator** (client component): the package selector is a radio group styled as tags.
  Selecting one tensions its spokes, updates the hub's price and turnaround and highlights the service-sheet
  column. Spokes and rows cross-highlight on hover and focus. Arrow keys move between packages. The choice
  is announced politely. Without JS, the wheel renders with the featured package's spokes tensioned, and
  the full service-sheet table shows every package, so nothing is hidden. The spoke animation is disabled
  under reduced motion.
- **E-bike cutaway explorer** (client component): the hotspots are buttons tied to the numbered parts list.
  Activating one highlights the part in the art and expands its description. Without JS, all six
  descriptions are visible in the list.
- **Open-now stamp and today's hours** (client component): computed in the browser in `America/New_York`
  and refreshed every minute. It shows "Open now · closes 6:00 pm", "Closed · opens Sat 9:00 am", etc. Static
  and no-JS output shows the neutral weekly hours with no status. Hours never cross midnight.
- **Tag rail** at 390px: a native horizontal scroll with CSS scroll-snap, and no JS needed.
- No booking, payment, cart or stock features.

### Acceptance criteria

Visual (check in screenshots, light and dark, 390px and 1440px):

- The first screen at 390px shows the work-stand art, the head-badge wordmark, the headline and the
  "Send a workshop enquiry" button. At 1440px, the work-stand scene fills the right side and the headline's
  last sentence is copper.
- The Lacing Wheel appears on Home and on `/tune-ups/`, and choosing a different package visibly changes
  which spokes are copper.
- Packages appear as hanging service tags on a handlebar rail, not as a card grid. Repairs appear as tags on
  pegboard. No two consecutive Home sections share a layout or background treatment.
- The header, footer, every PageHead, Contact and the 404 use Squada One, the copper palette and the
  themed art (head badge, chainring, pegboard, dropped chain).
- Dark mode keeps the concrete speckle, the pegboard holes, the copper highlights and the manila tags,
  with dark ink on the tags. It reads as a workshop at night, not an inverted page.
- Nothing could pass for the neutral starter: no system fonts, no starter spacing, no plain centred hero.
- No artwork, the OG image or any generated image contains the business name, slogan, street, town, phone,
  prices or any other business-specific text.
- Changing `site.config.json` name to a 45-character name, the hero headline to one sentence and the phone
  to blank updates every visible occurrence. The head badge wraps cleanly at 390px, and the phone line
  disappears.

Brief-specific checks:

- Package and repair data tests: unique IDs, valid checklist references, whole-dollar prices in range, turnaround
  1–14, exactly one featured package, a note on every unavailable repair, and failures that name the item and field.
- The service-sheet table, tags, wheel hub and E-bike Service spec plate all read from `content/packages.ts`.
  No price is repeated as a literal.
- Hours tests in `America/New_York`: Tue 09:59 is closed and 10:00 is open, Tue 17:59 is open and 18:00 is
  closed, Mon is closed all day, and Sat and Sun boundaries are checked too. Cover the DST change days (8 March and
  1 November 2026) at opening time. The schedule rejects `closes <= opens`.
- Contact and package copy never says booked, reserved or confirmed for drop-offs or repairs, and no page
  implies payment. The E-bikes page states that battery packs aren't opened or rebuilt.
- Owner edit, end to end: change Shop Tune's `priceUsd` to 119, set `fork-lower-service` to `available:
  true`, and set the lead time to 5. Rebuild, and confirm that the Home tag, the wheel hub, the service
  sheet, the Workshop repair board and the lead-time chip all update, with no other file changed.
- `jamstacks/config.json` uses the gallery name and description above, type `bikeshop` and style `industrial`.
