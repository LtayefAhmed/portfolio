# Design

The site presents AI systems that show their work, so the site does the same. Every factual claim
links to its evidence, and colour is used to say what state something is in, not to decorate.

## Principles

1. **Claims carry their source.** A number, a ranking or a date has a source marker next to it.
   The marker opens the evidence: a repository file, a README line or a certificate.
2. **Colour is state.** Three colours mean something everywhere on the site:
   verified (green), uncertain (amber), handed to a person (coral). Nothing else is coloured.
3. **One loud thing per screen.** The name in the hero is the loud thing. Everything around it
   stays quiet: left-aligned text, generous space, thin rules only where they separate content.
4. **Motion answers the visitor.** Hover, scroll and click get a response. Sections do not fade
   in on their own. The intro and the hero mask are the only moments that move unprompted.
5. **Calm by default when asked.** With `prefers-reduced-motion`, the site is a static document:
   no smooth scrolling, particles or 3D, and crossfades of 150 ms at most.

## Colour

Dark is the default. Light follows the system setting or the toggle.

| Token | Dark | Light | Use |
|---|---|---|---|
| `--ink` | `#17131F` | `#F4F3F8` | Page background |
| `--surface` | `#221C2D` | `#E9E7F0` | Raised panels, popovers |
| `--line` | `#3A3247` | `#CFCBDB` | Rules and outlines |
| `--text` | `#EDE8F3` | `#1E1A29` | Body text |
| `--muted` | `#A79FB5` | `#5E5770` | Secondary text |
| `--verified` | `#8FE3C0` | `#0B6B4F` | Checked against a source |
| `--uncertain` | `#F4C25B` | `#7C5500` | Low confidence, projected |
| `--human` | `#FF8E7C` | `#B4432F` | Handed to a person |

All text colours reach at least 4.5:1 on `--ink` and `--surface` in both themes.

## Type

| Role | Family | Notes |
|---|---|---|
| Display | Bricolage Grotesque, variable (`wght`, `wdth`) | Headings and the name. The width and weight axes drive the elastic hover. |
| Text | Source Serif 4, variable (`wght`) | Body copy. Line height 1.6, measure under 72 characters. |
| Mono | JetBrains Mono | Only for real identifiers: file paths, commands, metric names. |

Scale (ratio 1.25, body 17 px): 13.6 · 17 · 21.25 · 26.6 · 33.2 · 41.5 · 51.9 px.
The name uses `clamp(4rem, 13vw, 13rem)`.
Sentence case everywhere. No all-caps labels and no label above every heading.

## Space and layout

4 px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
12-column grid, max width 1320 px, 24 px gutters (16 px on mobile).
Content is left-aligned. The name in the hero runs the full width of the grid.

## Motion

| Kind | Duration | Easing |
|---|---|---|
| Hover response | 120 ms | `cubic-bezier(.16, 1, .3, 1)` |
| State change | 240 ms | `cubic-bezier(.16, 1, .3, 1)` |
| Reveal (opening a panel) | 480 ms | `cubic-bezier(.16, 1, .3, 1)` |
| Signature moment (intro) | 900 ms | `cubic-bezier(.16, 1, .3, 1)` |
| Scroll-scrubbed | follows scroll | `cubic-bezier(.65, 0, .35, 1)` |
| Elastic letters | 380 ms | `cubic-bezier(.34, 1.56, .64, 1)` (overshoot) |

## Effects, one per section

| Section | Effect | Fallback (touch or reduced motion) |
|---|---|---|
| Intro | Photo stack that collapses into the name | Skipped |
| Hero | Name as a mask over a live signal texture; letters stretch on hover; particles disperse on scroll | Static fill |
| How I build | 3D reviewer object that changes state colour per principle | Static drawing |
| Work | Hover index with a preview that follows the cursor; X-ray reveals the architecture | Tap to open; X-ray is a toggle |
| Hackathons | Rolodex of the four results | Plain list |
| About and lab | The reviewer object follows the cursor | Static |

## Components

- `SourceChip`: a small numbered marker after a claim. Opens a popover with the source and a link.
- `StateTag`: verified, uncertain or human, using the state colours.
- `NameMask`, `ImageStackIntro`, `Guide3D` (lazy-loaded), `ProjectIndex`, `XRayFrame`, `Rolodex`,
  `Timeline`, `ContactCTA`, `Cursor`, `ThemeToggle`, `SmoothScroll`.
