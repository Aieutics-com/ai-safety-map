# The AI Safety Map

A cited sense-making map of how AI risks spread. Two races sit at the top. The race between AI labs feeds one compute and capability engine, whose effects travel through eight channels into twelve systemic outcomes. The race between states feeds channels and outcomes directly. Reinforcing loops carry some of these effects back up into the engine; no credible source yet shows a loop back to the races. Every link and figure cites its source. A link no source supports comes off the map; a link where facts only point the way stays, marked as my reading.

- Live map: https://resources.aieutics.com/ai-safety-map/
- Ripple Canvas, a one-page screening tool built on the map: https://resources.aieutics.com/ai-safety-map/ripple-canvas/ (worked examples: [Pivotal Research](https://resources.aieutics.com/ai-safety-map/ripple-canvas/example/), [Ada Lovelace Institute](https://resources.aieutics.com/ai-safety-map/ripple-canvas/example/ada-lovelace/), [AI Whistleblower Initiative](https://resources.aieutics.com/ai-safety-map/ripple-canvas/example/ai-whistleblower/); from publicly available data, for illustration purposes only)
- For your own AI use: AI Fluency Diagnostic, https://fluency-diagnostic.aieutics.com, and AI Switch Check, https://resources.aieutics.com/switchAI/
- Will AI take over the world? A short, sourced answer: https://resources.aieutics.com/ai-safety-map/will-ai-take-over-the-world/
- Open disputes in AI safety, one page each, with the evidence that would settle them: https://resources.aieutics.com/ai-safety-map/disputes/
- UK Interest Map, how each card shows up in UK search and YouTube demand: https://resources.aieutics.com/ai-safety-map/uk-interest-map/

By Alexandra Najdanovic, Aieutics. A side project and a work in progress.

## Why this map exists

The taxonomies list risks. This map connects them.

My reading on AI safety was linear, while the field behaves as a system. Rather than reinvent the wheel, I started from the taxonomies the field already uses, then widened them with research and reports those taxonomies leave out. Where I hope it goes: a shared language for the dynamics at play, so the sense-making itself becomes easier to make sense of, and a way to spot where stories are missing and where points of view diverge.

## Approach

The live page has an **Approach** tab with the full version, its counts recalculated from the data on every load. In brief:

### 1. Start from existing ontologies

Every node carries two tags from the field's own taxonomies:

- the [MIT AI Risk Repository](https://airisk.mit.edu/risks) domains and subdomains (Version 4, December 2025; the subdomain names shown are still unverified);
- the International AI Safety Report 2026 categories: malicious use, malfunctions and systemic risks.

I also read MTAIR, an earlier map of AI risk, for its method. Its arrows show how the model infers, not what causes what, so any link taken from it is marked interpretive. Neither taxonomy says how one risk feeds another. That gap is what the map sets out to fill.

### 2. Widen with the literature

The taxonomies gave categories; research and reports gave mechanisms, and perspectives the categories flatten. Sources cover energy and climate (International Energy Agency, Epoch AI, the water footprint of AI models, machine learning for climate), social cohesion (AI persuasion, automated influence operations, and a paper arguing AI misinformation fears are overblown, kept on purpose), race and systemic risk (catastrophic AI risks, gradual disempowerment), and forecasts and levers (AI Futures Project, each tagged as that project's view on the cards). Chinese sources cover state governance and frontier-risk evaluation (Concordia AI, Shanghai AI Lab). Version 6 adds risks from interacting AI agents (Cooperative AI Foundation) and a check against a systemic-risk taxonomy (Uuk et al., 2024); links that rest on a taxonomy alone are marked [TAXONOMY-ONLY]. Where sources disagree on a link, both positions are kept with what would settle them. Version 7 separates how fast models improve from how fast they are put to use, records the dispute between the two (Narayanan and Kapoor, 2025), and shows doubts under links.

### 3. Order by a hierarchy of effects

Cards are ordered by tier: races, engine, channels, outcomes. A card's tier follows the map's tier rules, not the number of links from the race. Lower on the page means a later tier, not less serious.

- **Root drivers**: the lab race and the state race, shown side by side because no credible source yet joins them;
- **Engine**: money, compute and capability amplifying each other;
- **Channels**: the routes that carry effects outward;
- **Outcomes**: where those effects land;
- **Loops** (R, B): closed cycles that climb back up the hierarchy and amplify or damp the engine; none yet returns to the races;
- **Brakes** (K): one-way levers that slow a link without closing a loop.

### 4. Weigh the evidence

Every link is a causal claim, but not every link has a source that states the cause. On 23 December 2026, 60 of 123 links rest on a source that states the cause; 63 are inferred and marked interpretation, never rated above weak. Sources do not carry equal weight, and the page shows it:

- solid citation pills: research (peer reviewed or preprint), institutional reports and official documents;
- dashed pills: forecast models, policy proposals and field framing;
- `[UNSOURCED]`: no source passage supports the link or figure; shown, not hidden;
- *interpretive*: read from an inference diagram, or going beyond the source's wording;
- a figure appears only where a source gives one; everywhere else the card reads "unknown".

### 5. What the map cannot tell you yet

A gap tells you where the evidence stops, so the gaps stay visible. Known blind spots: oversight in practice (the legal and institutional mechanisms international oversight would need); history (base rates from earlier technologies on how fast adoption and job losses run); risks that do not start in a race, such as open-source spread; and benefits, which appear only as weak brakes. Version 7 brought in the view of AI as a normal technology. Version 8 (2 December 2026) records the quoted facts behind 120 of the 128 links in `map-v3.json`, not yet shown on the page, sets out 24 disputed links, and widens the speed debate with seven sources. Version 8.6 (3 December 2026) adds three rights cards (discrimination, privacy, copyright), a deepfakes node and a global AI divide node, and moves references to their own tab. Version 8.7 (3 December 2026) checks every link fact by fact: eleven with no supporting fact came off; links where facts only point the way stay, marked as interpretation with a note on what is missing. Version 8.9 (3 December 2026) adds a "How AI was used" section to the Approach tab and a footer link to it; errors can be reported in this repository's issues. 8.8 (3 December 2026) gives every link one plain reader sentence, without working tags. Version 9.0 (4 December 2026) adds a Responses tab: who is working on each part of the map, with which policies and whose money. Version 9.1 (4 December 2026) links the Aieutics logo to the resources page. Version 9.3 (4 December 2026) explains the Unclaimed ideas on the Responses tab and corrects its counts (113 projects, 53 unclaimed). Version 9.4 (4 December 2026) adds twenty sources and stronger evidence on nineteen links, mostly where the map was thinnest. Version 10.0 (9 December 2026) re-checks every card and link against its facts: nineteen links lose the interpretation mark, six gain it, model progress to deepfakes comes off, and two cards are sized by credible sources instead of forecasts. It also brings the shape in line with the tier rules: two boxes moved card, Cultural reliance and Privacy became outcomes, nine boxes with no link came off, and a starting card may now feed a channel directly. Version 10.1 (9 December 2026) shows reference dates in words, drops 1 January dates where only the year is known, and spells out abbreviations on the Disputes tab. Version 10.2 (10 December 2026) adds seven independent sources on Google and Meta: deceptive AIs to the oversight gap rates strong, and three links read as disputed. The page now names its one address for search engines and carries sharing previews. Version 10.3 (12 December 2026) fills out the Responses tab: more UK organisations, each listed after review (75 of 82 with two independent signals), organisation profiles, new UK grants in the money views, and Open now widened to the UK and Europe with checked-on and closing dates. The map itself is unchanged. Version 12 (23 December 2026) gives every page a new design in orange, black and white, with meaning carried by shape, size and labels, and opens the Network on the links that loop back; cards, links, ratings and sources are unchanged. Version 11.6 (23 December 2026) corrects the introduction: only the race between labs feeds the engine; the race between states feeds channels and outcomes directly. Version 11.5 (23 December 2026) rewrites the guided tour to start from the person; cards, links, ratings and sources are unchanged. Version 11.4 (23 December 2026) opens on the Human-centric map, which places the same cards by how close the harm is to a person, and gives each card a plain-language line; links, ratings and sources are unchanged from 11.3. Version 11.3 (23 December 2026) adds a box, Cognitive offloading (people handing thinking to AI), which connects Cultural reliance to wider AI use and to Human disempowerment, and shows the link from AI companions to social cohesion as a harm, not a brake (123 links: 60 stated, 63 my reading). Version 11.2 (23 December 2026) adds a new outcome, a mass-casualty biological or chemical attack: the weapons box is split into biology and chemistry, with two new brakes (the physical barriers between design and attack, and DNA synthesis screening) and detection after a release, from 17 newly read sources. It also adds evidence on oversight from METR, the UK AI Security Institute, the EU AI Scientific Panel and Anthropic's share filing, and on biology from two California laws and three pieces of work on DNA screening; no rating changes on those links (120 links: 59 stated, 61 my reading). Version 11.1 (20 December 2026) adds evidence to five links into the oversight gap from eleven new sources and marks two more links disputed; no rating changes. Version 11 (17 December 2026) adds two real attacks that used AI agents to the Military AI card, more evidence on four existing links from six new sources, and a dispute on self-replication to the oversight gap; no rating changes and no new boxes or links. Version 10.9 (15 December 2026) adds passages for and against seven existing links from six new sources (SaferAI and the Centre for Long-Term Resilience, Apollo Research, UK AI Security Institute authors, RAND Europe, OpenAI and Anthropic), takes two facts that covered only one end off one of them, and changes no rating; views now count for at most half as much as evidence. Version 10.8 (14 December 2026) adds evidence from METR, RAND, Epoch AI, Anthropic and a 2022 drug-discovery study to eight existing links; AI-to-AI interaction to the oversight gap now rates strong, and the Lab race card records a paper disputing the China-race framing. Version 10.7 (14 December 2026) rewrites the UK Interest Map around where UK search attention grows and where it is missing, with a calendar of when people search. The map also adds a risk box, Evaluation gaming (AI agents cheating the tests used to measure them), with one moderate, disputed link to the oversight gap from METR's reports, redefines Automated AI research as a growing share of AI research done by AI, and reads nine more sources in full (112 links: 59 stated, 53 my reading). Version 10.6 (14 December 2026) keeps the Menu bar in place while scrolling and puts it on every page, companions included; the map data is unchanged. Version 10.5 (14 December 2026) adds a Menu for Approach, References and the companion pages, groups the References by kind with side dots, and switches light and dark mode with an icon; the map data is unchanged. Version 10.4 (14 December 2026) shows each link's rating (strong, moderate, weak, or contested with its support) under stricter rules: ratings changed on 18 of the 111 links, and contested links fell from 20 to 8. The Approach tab gains a legend for the ratings, the Disputes tab shows them, and the Responses tab was re-checked, with 126 Survival and Flourishing Fund grants placed again. Version 9.6 (7 December 2026) adds a side navigation to the Cascade view: four dots for its tiers, the map data unchanged. Version 9.5 (6 December 2026) adds lab research on deception and oversight: two links on the oversight chain now rest on stated evidence, one of them still disputed. 9.2 (4 December 2026) counts visits to the map and Responses tab with GoatCounter, which sets no cookies. Signals resting on a single source are held back for a planned emerging layer, not drawn on the main map. The next iteration reads sources on jobs and the economy, then policy documents. Version 12.1 (23 December 2026) adds one source, Google's ATLAS 2.0 report on the use of its own AI products, to the Power concentration card and to the dispute over adoption and mass unemployment; no link or rating changes. Version 12.2 (24 December 2026) gives the page a clearer title and description and a picture when it is shared; the map data is unchanged. Version 12.3 (24 December 2026) adds a page that answers "Will AI take over the world?" and opens the Cascade with a plain question; the map data is unchanged. Version 12.4 (24 December 2026) adds an outcome card, Loss of control, with no arrow leading to it, and three sources; no link or rating changes. Version 12.5 (25 December 2026) gives each disputed question its own page and lists them by theme; the map data is unchanged. Version 12.6 (27 December 2026) makes links to a tab, a card or a tour step work on a map that is already open, labels the two disputes about method Side A and Side B, and carries Ripple Canvas 1.6; the map data is unchanged. Version 12.7 (27 December 2026) rates two links into the oversight gap strong, from moderate: AI doing AI research and deceptive AIs. Eight more links gain evidence and keep their ratings, among them a Chinese study of job adverts on both sides of the mass unemployment dispute. It adds fourteen sources, seven of them AI companies writing about themselves, and updates "Will AI take over the world?" with four of them; cards and the number of links are unchanged. Version 12.8 (28 December 2026) also counts which tabs are opened on the map and on Responses, again with GoatCounter and without cookies; cards, links, ratings and sources are unchanged. Version 12.9 (29 December 2026) adds an invitation for AI safety founders to book a 30-minute call from the Ripple Canvas and its guide; cards, links, ratings and sources are unchanged. Version 13 (31 December 2026) brings Responses up to date with the map: it gains the Loss of control and Mass-casualty attack cards and nine organisations (91 shown, 300 grants), and everything collected for it except papers was read again for Loss of control. The Human disempowerment card adds how people could lose their say in shared decisions, from a RAND model that nobody has observed in practice. Two links about handing thinking to AI gain new studies and are now marked disputed, each with its own page. Four new sources. The number of cards and links, and every rating, are unchanged.

## How to read the page

- **Human-centric map** (opening view): the same cards placed by how close the harm is to a person: me, people around me, where I live, my country, the world, with the causes at the top. Each card has a plain-language line, what feeds it and what it feeds. The placing is my choice, not a finding. The map covers harms, not yet the good AI could do.
- **Cascade view**: cards in four tiers. Each gives a one-line mechanism, a sourced magnitude or "Magnitude unknown", the cards it feeds, and a panel with the story, time horizon, severity in the source's own terms and link-by-link sources.
- **Network view**: the same cards as a hand-placed diagram, best read on a desktop screen. At rest it draws only the links that loop back, as thick orange lines; pointing at a card shows all its links. Thin black links run down the hierarchy, and double lines are brakes and levers. Line pattern shows the best evidence behind a link: solid for research or institutional reports, dashed for forecasts, proposals or framing only, dotted where no source was found. A loop drop-down reads each loop as a cited chain. A closed "More tools" panel holds the category filters, a path finder that lists downward chains between two cards, the focus setting (one or two steps in, out or both when a card is clicked) and the brakes toggle. A ? marks a recorded doubt and ≠ a dispute; both show once a loop, path or card is selected. On wide screens the explanation sits in a side panel beside the diagram. Cards are reachable by keyboard.
- **Disputes tab**: every link where sources disagree, each with the ground both sides accept, the positions and their assumptions, and the evidence that would settle it.
- **Filters**: Cascade and Network can be filtered by MIT AI Risk Repository domain and by International AI Safety Report category.
- **Ratings**: each link carries one of four ratings: strong, moderate, weak or contested. Strong needs two independent organisations resting on different studies, at least one with real-world data. Ratings are worked out by rule from the sources, never typed by hand.
- **Guided tour**: eleven steps, starting from the person (start with me, pick a card, follow it back to the causes, the loops, the evidence, brakes, disputes, who is working on it, companion tools, finding your way, sources). Each step has its own named link, for example #tour-loops, so an article can open the map at that step.
- **Approach tab**: the method above, with live counts.

## Repository contents

| Path | What it is |
|---|---|
| `index.html` | The map: one static page, client-side only, data embedded |
| `map-v3.json` | The map data: nodes, cards, edges, loops, sources and the passage each link cites |
| `ripple-canvas/` | The Ripple Canvas, its guide and three worked examples |
| `will-ai-take-over-the-world/` | A short, sourced answer to the question, with links into the map |
| `disputes/` | A list page and one page per disputed question, built by `build_disputes.py` from `map-v3.json` and `disputes_content.json` |
| `uk-interest-map/` | UK search and YouTube demand per card |
| `search-topics/` | Earlier copy of the UK Interest Map |
| `llms.txt` | Summary for language-model crawlers |
| `aieutics-logo.png` | Aieutics logo (not covered by the licence) |

No build step is needed to view the site: open `index.html`. The pages are generated from a private working folder and copied here, so edits made directly in this repository may be overwritten on the next release.

## Feedback

Every number links to its source: if you read it differently, say so. Open an issue here or get in touch via https://www.aieutics.com.

## Licence

The AI Safety Map (`index.html`, `map-v3.json`) and the Ripple Canvas (`ripple-canvas/`) are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). You may share and adapt them, including commercially, with credit, a link to the licence and an indication of any changes. Do not suggest that Aieutics endorses your version.

Not covered: quoted passages and the cited works, which remain their authors' under their own terms; the MIT AI Risk Repository and International AI Safety Report category names; the Aieutics name and logo. The UK Interest Map keeps the licence stated on its page (CC BY-NC-ND 4.0). See [`LICENSE`](LICENSE).

## Cite as

The AI Safety Map | Alexandra Najdanovic | 2026 | https://resources.aieutics.com/ai-safety-map/
