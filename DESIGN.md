# Design: glass box

Most AI is a black box. The site's object is a glass box you can see inside: a transparent cube that
bends what is behind it and carries points of light in the three state colours. It is the same cube
in the hero, in "How I build" and in Contact, so it reads as one character moving through the page.

## Principles

1. **One object per section, two or three lines of text.** The longer story lives on `/work/[slug]`.
2. **Claims carry their source.** A number, a ranking or a date has a numbered marker that links to
   the source list in the footer.
3. **Colour is state.** Mint means checked against a source, amber means unsure or a ranking, coral
   means handed to a person. Nothing else on the page is coloured.
4. **There is a light source.** A soft light sits behind Ahmed and behind the cube, so the dark
   jacket and the glass separate from the background.
5. **Motion answers the visitor.** The cube turns slowly and leans toward the pointer; everything
   else moves only on hover, scroll, click or copy.
6. **Calm when asked.** With `prefers-reduced-motion`, the cube is a still image, the parallax and
   stamp animation are off, and scrolling is native.

## Colour

Clean room (light) is the default. Night lab (dark) is the toggle; the choice is remembered.

| Token | Night lab | Clean room | Use |
|---|---|---|---|
| `--ink` | `#10141C` | `#EEF2F5` | Page background |
| `--ink-deep` | `#0A0D13` | `#E3E9EE` | Bottom of the hero, media wells |
| `--surface` | `#1A202B` | `#FFFFFF` | Cards and panels |
| `--line` | `#29313D` | `#D3DBE2` | Outlines |
| `--text` | `#ECEFF4` | `#121821` | Text |
| `--muted` | `#9AA4B2` | `#4D5866` | Secondary text |
| `--name` | `#2F3947` | `#C2CDD7` | The big name behind the photo |
| `--rim` | `159 216 255` | `255 255 255` | The light behind the subject (RGB triplet) |
| `--verified` | `#8FE3C0` | `#0F7A5A` | Checked against a source |
| `--uncertain` | `#F4C25B` | `#8F6200` | Unsure, projected, rankings |
| `--human` | `#FF8E7C` | `#B4432F` | Handed to a person |

## Type

| Role | Family | Use |
|---|---|---|
| Display | Bricolage Grotesque (variable) | Headings, the big name, buttons, the nav |
| Text | Hanken Grotesk | Body copy, 17 px / 1.6 |
| Accent | Source Serif 4 italic | Only the question that opens each project card |
| Mono | JetBrains Mono | Only real identifiers |

The big "AHMED / LTAYEF" is decoration (`aria-hidden`); the readable name is the h1 beside the
tagline. Sentence case everywhere.

## Layout

- Max width 1320 px, 40 px side padding (20 px on phones). Sections get 72–128 px of vertical space.
- Hero, back to front: light, the two lines of the name, the cube over the end of the name, the
  photo, the copy. The photo is fully opaque and leaves clear space under the nav.
- Phones: the nav stays at the top; the hero stacks name, photo with cube, then copy; the carousel,
  the four rules and the journey strip scroll sideways.

## The cube

- One pre-rendered loop: a bevelled glass box with points in the three state colours drifting
  inside, a quarter turn every 7 s, slowed around the corner-facing pose. Rendered in Blender
  (Cycles), with the page showing through the glass.
- Files in `public/video`: `cube.webm` (VP9 with transparency), `cube.webp` (animated, 15 fps, for
  Safari, which can't play transparent WebM), `cube.mp4` (over the page colour, last resort) and
  `cube-poster.webp`.
- One cube travels between the stops (`data-glass="hero" | "how" | "skills" | "contact"`): it eases
  to whichever stop is most on screen and leans slightly toward the pointer. Phones get the same
  loop.
- The halo is CSS: the three state colours, blurred, behind the glass, so it works in both themes.
  Copying the email turns it mint for a moment.
- With reduced motion (or before the loop loads) each stop shows the poster frame.

## Motion: rails

- Work and Journey are rails: on desktop with a mouse (and without reduced motion) the header and
  card track stay pinned while the page scrolls down, and the cards move sideways, one pixel per
  pixel scrolled. The arrows scroll the page to the matching card.
- Phones, touch and reduced motion keep a native sideways swipe, with the same arrows and counter.
- A rail switches itself off if its pinned part is taller than the screen. On screens up to 900 px
  tall the Work cards shrink with the screen height so this does not happen on laptops.
- Result cards in Journey fan out the event's other photos over the main one on hover, or with
  the "+N" button on touch and keyboard.

## Languages

- English at `/`, French at `/fr` (`content/i18n/en.ts`, `fr.ts`). Case studies stay in English.
- The French was reviewed and is published: `/fr` is indexed, in the sitemap and in the hreflang
  links. Every English change is mirrored in `fr.ts` in the same commit.

## Components

- **Pill nav:** glass pill, a lamp that slides under the section in view, CV button always visible.
- **Project card:** screen with an X-ray lens onto the architecture diagram, the question in serif
  italic, the result badge, one line with its state mark, stack chips, case study / GitHub / demo.
- **Exploded box:** four glass slabs (AI/ML, back end, front end, platform). A skill lists the
  projects and roles whose stacks include it; the list is computed, never written by hand.
- **Journey strip:** internship cards and the four results with their photos.
- **Copy email:** copies the address and drops a "Verified · copied" stamp.
- **Back to top:** a diamond that fills as you read.

## Motion

| Kind | Duration | Easing |
|---|---|---|
| Hover | 160 ms | `cubic-bezier(.16, 1, .3, 1)` |
| Nav lamp, slabs | 420–520 ms | `cubic-bezier(.16, 1, .3, 1)` |
| Stamp | 520 ms | spring `cubic-bezier(.2, 1.6, .4, 1)` |
| Cube | continuous, 0.12 rad/s | eased toward each anchor |

## Language

English is published. `content/i18n/fr.ts` is a French draft with the same keys; it gets a route,
a sitemap entry and a switch only after review.

## Effects added in the last pass

- **Opening (home page only, once per page load, not with reduced motion):** a pane of glass with
  the monogram and "Click the glass to enter" ("Tap" on touch screens). It waits: a click, a tap,
  Enter or Space breaks it, with the sound of breaking glass. Shards fall, the photos land in a stack and fly out across the screen, and the hero is
  underneath. Any click, key, wheel or touch after the break skips to the page. The head script sets
  `html[data-intro]` before the first paint and lifts it after 9 s whatever happens.
- **Name fill:** the big name is cut out of footage of the glass cube (`public/video/name-fill.*`),
  drawn on a canvas after the page has loaded. Darker on the light theme, lighter on the dark one.
  Reduced motion gets one still frame.
- **Journey photos:** every photo on a card opens in a lightbox over a blurred page, with arrows,
  arrow keys and Esc. Any card added later gets this through `CardPhotos`.
- **Particle monogram** at the foot of every page: it forms from a cloud when it scrolls into view
  and scatters away from the pointer.
- **Sound:** off by default. Nothing plays, and no audio is set up, until the visitor turns it on
  with the speaker button; the choice is remembered. Then: breaking glass (computed sample by sample
  in `lib/glass.ts`) and a whoosh in the opening, pop and close for the lightbox, a tick for
  carousel arrows and skills, a shuffle for the photo fan, a stamp for copying the email, a click
  for the theme.
- **Nav:** from 900 px up, the full pill with the sections, language, sound, theme and CV. Below
  900 px: the home diamond, a Menu button and CV; the menu panel holds the sections and the
  switches (closes on Escape, a click outside or a chosen section). The home diamond is also
  "back to the top" and fills as you read; there is no floating button over the content.
- **Particle monogram** dots use the three state colours, mint to amber to coral from left to right.
- **What crawlers see:** the server sends the whole page; the opening's cover is added by script
  after load, so search engines and link previews (LinkedIn, WhatsApp) read the content and get the
  preview image from `app/[lang]/opengraph-image.tsx`, in the page's language.
