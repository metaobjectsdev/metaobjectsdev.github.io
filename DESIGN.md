# Design: MetaObjects

Covers metaobjects.dev: the home page, getting started, what it checks, generators, compare, built with it, requirements, the story, videos, the roadmap and articles. The values here are the ones in `www/styles.css`; change both in the same commit.

## Surfaces and systems

- **Home: website.** A developer product site. Audit type `website`.
- **Inner pages: website, reading surface.** A quiet page, a page index, long text and code.
- **The metamodel reference (`/reference`)** is generated in the MetaObjects monorepo and links this stylesheet. It is not designed here yet; token aliases in `www/styles.css` keep it on the palette.
- **Device classes:** phone (390), tablet (820), laptop and desktop (1440), very large (2560). Each has its own layout.

A feature inventory comes before any redesign: every section, link, code sample, table, video and anchor on a page stays reachable afterwards. A section may fold its detail under a summary, or move to an inner page that the navigation names, with a redirect from its old anchor; it is not cut. The one exception is a passage that hedges or argues against using the tool: the owner may ask for it to be reworded or removed, and a limit that is still true is then stated once, as coverage, in the "Supported today" table on the compare page.

## Personality

A senior engineer showing their own tool with some pride: precise, generous with real code, and warm. The product is a model that fans out into every app's code, and a build that fails when one falls behind. The page shows that happening. It is a calm, muted blue first screen with the product working on it, not a grey docs template, a neon terminal or a startup page with three feature cards.

Three words: **precise, generous, clear**.

## Palette

Muted steel blues. The top of every page is one steel-blue field; the home page puts the product on it in a dark slate-navy window. The rest of the page is a cool blue-grey. Light is the only theme shown so far: the dark column is decided, checked and carried in the stylesheet's tokens, and `color-scheme` stays `light` until every page has been looked at in dark.

| Token | Light (default) | Dark | Use |
|---|---|---|---|
| `page` | `#ECEFF5` | `#0D1322` | Page background: cool blue-grey |
| `surface` | `#FBFCFF` | `#18203C` | Cards, table bodies, notes, menus |
| `raised` | `#FFFFFF` | `#222C4E` | The sticky page index, the model card |
| `line` | `#D3DAEA` | `#34406A` | Dividers, input borders, table rows |
| `text` | `#0A1436` | `#ECF0FB` | Body text and headings |
| `muted` | `#4D5878` | `#AAB4D0` | Secondary text, captions |
| `accent` | `#34558F` | `#9DB8E6` | The brand blue: the current section, focus ring, the primary action off the field |
| `accent-text` | `#2B4F94` | `#A9C2EC` | Links |
| `on-accent` | `#FFFFFF` | `#0A1436` | Text on the accent |
| `accent-soft` | `#DDE7F6` | `#25355A` | The current item in a page index, a prompt to copy, the "you write" note |
| `positive` | `#086337` | `#80DBA2` | Status: a check passes, a release is out |
| `notice` | `#7E4F04` | `#EFC876` | Status: needs attention, in progress |
| `negative` | `#A92227` | `#FB9890` | Status: a check fails, "out of step" in a drift diagram |
| `band-1` | `#3A5788` | `#3A5788` | The field at the top of a page, and nothing else |
| `on-band-1` | `#FFFFFF` | `#FFFFFF` | Text on the field |

White on the field is 7.1 to 1, and 5.6 where the field is lightest.

- **The workbench** is one slate-navy window, the same in both themes: window `#111A2E`, panes `#18233B`, pane headers `#1F2C48`, lines `#2F3E5F`, code `#E6EBFA`, dimmed code `#95A2BD`. Syntax is a low-chroma set of three (`#9DBBEA`, `#A9D3BF`, `#C7BCE6`), each 7 to 1 or better on a pane. Every code block on the site is a pane of it.
- **The trace** is `#8CCBEA`: the connectors from the model to the generated files, and the lines they join. It is used for nothing else.
- **The model** is the one light object on the workbench (`#FCFDFF` with `text`), so the eye starts there.
- On the field, the primary action is white with `text` on it; the secondary is a dark translucent fill with white text.

## Colour roles

- **The field means "you are at the top of a MetaObjects page".** Further down, sections are set apart by the step between page and surface, a rule, or space.
- **White on the field, then the brand blue elsewhere, means "start here":** Get started, links, the current item in the page index, focus.
- **The trace follows one field from the model into each generated file.**
- **Languages are named, not colour-coded.** Each code panel says what it holds in its title bar.
- **Status colours are for real status only,** always with a word: "Released", "In progress", "build fails".

## Type

- **Bricolage Grotesque** for headlines (700 to 800, tight), **Hanken Grotesk** for text (400, 600, 700), **Fira Code** for code only. All three are served from `www/fonts/`. Monospace never styles a heading, label or button; file names and commands are marked up as code.
- Sizes: 13 (code, code titles, captions), 15 (navigation, table cells, secondary text), 16 (buttons), 17 (body), 20 (lead), 22 (card titles), 32 (section headings), 44 (an inner page's title), 56 to 76 (the home headline). Eight at most on one screen.
- Body line height 1.6, column up to about 72 characters. Sentence case.

## Layout and density

**Home.** Main task: understand what the tool does and start. Always visible on the first screen: the headline, one sentence, Get started and one secondary action, and the product built as a component: the model file with connectors to the generated code beside it, all real code. One click: "Show the whole generated file" on each sample; language versions of one sample as tabs; the three starting points (new app, existing app, several apps) as tabs. Below, by scrolling: seven short sections: what an ontology is, what you get, start where you are, built with it, the whole files, new in 1.4 and planned for 1.5, start. The home page has no page index. Reference material lives on the inner pages and the home page links to it.

**Navigation.** Five links in the header (Get started, What it checks, Generators, Compare, Built with it), then "Docs", a button that opens a menu of the rest (Requirements, Videos, Roadmap, Story, Reference, Spec), then GitHub. Without the script the menu's links sit in the row; on a phone they are part of the one "Menu".

**Inner pages.** Main task: read one page, or follow its steps. The shell is the field (navigation, a one-line context, the title, a lead), then the page index on the left and the body beside it. Sections are separated by a rule. Getting started numbers its steps; the roadmap sets each release as a version beside its notes; videos set each title beside its player; the story has its dates in the left rail.

Every code block has a title bar and a copy button and scrolls inside itself.

**By device class.** Phone: navigation behind "Menu"; one column; the page index is a bottom bar that opens upward; tables stack; touch targets 44px. Tablet: one column at full width, the index still a bottom bar; the story's dates run across the top. Laptop and desktop: index, body, and open space to the right. Very large: wider index and body, text columns still about 72 characters; the story's closing note moves into a third column and video players grow.

## Shape, depth and materials

- 18px corners on the workbench window, 10px on panels, code panes and buttons, 6px on small controls. Three radii.
- One deep shadow under the workbench, one soft shadow on floating things.
- Outlines on inputs, focus and table rows only. Focus is a 2px outline with a 2px offset.

## Imagery and icons

- Real code and diagrams are the imagery. Diagrams are SVG in the palette with real names from the tool.
- Videos keep their posters. No stock art, no abstract blobs, no mascot.
- One outline icon set, 1.5px stroke. No emoji.

## Motion

- One moment: on load, the connectors draw from the model to the generated files. Nothing else animates on scroll.
- Copy shows "Copied" for 1.5 seconds. Hover 100ms. Reduced motion is honoured.

## Never

- A section, link or sample from the current page with no labelled way to reach it.
- Orange. Purple. Gold. A colour per section or per language.
- A first screen that describes the tool without showing it. Fake or simplified code. Sample numbers.
- Monospace outside code. A capitalised label above every heading. Three identical feature cards. A stat row.
- Meta strings joined with middle dots, an arrow appended to a link, a label built as "word — fragment".
- Grey text that fails 4.5 to 1. A code block without a title and a copy button.

## Brief block

> **Load first.** Anthropic's `frontend-design` skill, then the design skill.
> **What it is.** The site for an open-source developer tool: one typed model, code generated from it for every app that shares the data, and a build check that fails when an app falls behind. Readers are engineers and their coding agents.
> **Feel.** Precise, generous, clear. Muted steel blues. Not a neon terminal, not purple, never orange.
> **Main task.** Home: understand the tool and start; the first screen shows the product as a built component. Inner pages: read one page or follow its steps. Everything a page carried stays reachable.
> **Colours, and no others.** Page `#ECEFF5`, surface `#FBFCFF`, raised `#FFFFFF`, line `#D3DAEA`, text `#0A1436`, muted `#4D5878`, blue `#34558F` with `#FFFFFF` on it, links `#2B4F94`, soft `#DDE7F6`, positive `#086337`, notice `#7E4F04`, negative `#A92227`. The field is `#3A5788` with white text. The workbench window is `#111A2E` with panes `#18233B` and code `#E6EBFA`; the trace is `#8CCBEA`.
> **Type.** Bricolage Grotesque headlines, Hanken Grotesk text, Fira Code for code only. Sizes 13, 15, 16, 17, 20, 22, 32, 44, and 56 to 76 for the home headline. Sentence case.
> **Shape.** Radii 18, 10 and 6. One deep shadow under the workbench, one soft shadow on floating things.
> **Process.** Inventory, then build with the tokens in `www/styles.css`. Render phone, tablet, desktop and very large, look at every screenshot, run the audit with `{ type: 'website' }` and the palette check on this file.
