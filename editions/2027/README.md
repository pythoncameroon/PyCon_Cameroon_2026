# PyCon Cameroon 2027

The website for **PyCon Cameroon 2027** in Douala, the yearly conference of Cameroon's Python community. It helps people plan their trip: the programme, speakers, sponsors, tickets, visas, the venue and the host city. It is available in English and French.

- **Site URL:** https://cm.pycon.org/2027/en (French: https://cm.pycon.org/2027/fr)
- **Previous edition (2026, Yaoundé):** https://cm.pycon.org/2026/en/
- **Contact:** organizers@pythoncameroon.org

> The 2027 dates are confirmed: **26–28 August 2027**. The venue, tickets and the call for proposals are **not confirmed yet**. The site says so wherever they appear. See [Updating event details](#updating-event-details) for how to switch them on.

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router) with React 19 and TypeScript. Every page is pre-rendered as static HTML.
- Plain CSS: one global stylesheet per page plus a few CSS Modules. No CSS framework.
- [GSAP](https://gsap.com/) for animation and [Lenis](https://lenis.darkroom.engineering/) for smooth scrolling. Both respect `prefers-reduced-motion`.
- Exported as static files (`output: 'export'`, `basePath: '/2027'`) and served by Firebase Hosting with the other editions of this repository.

## Getting started

You need **Node.js 22** (the version CI uses) and npm.

```sh
cd editions/2027
npm install
npm run dev
```

Open http://localhost:3000/2027/en.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Export the static site to `out/` |
| `npm run typecheck` | Check TypeScript types without building |

## Project structure

```
app/
  [lang]/            Every page, built once per language (/en and /fr)
    page.tsx         Home
    about/ agenda/ akana/ attend/ code-of-conduct/
    financial-aid/ speakers/ sponsors/ tickets/ ubucon/ venue/
    not-found.tsx    The 404 page
    layout.tsx       Root layout: <html lang>, header, footer, theme, metadata
    globals.css      Design tokens and base styles shared by every page
    dark-theme.css   Dark theme overrides
    pages.css        Shared styles for the inner pages
    opengraph-image.tsx
  global-not-found.tsx  The 404 page for any unknown URL
  shell.ts           Fonts and the theme boot script shared by both root layouts
  sitemap.ts
components/          Header, footer, hero, programme schedule, speaker wall, shared UI
content/             Conference data: 2026 schedule, speakers, recap, Douala guide
lib/
  site.ts            Dates, venue, ticket status, links, navigation (edit this first)
  i18n.tsx           English and French text for the header, menu and home hero
  locale.ts          Language list and the helpers that put /en or /fr in a path
  imageLoader.ts     Prefixes image paths with /2027
  seo.ts             Page metadata helpers
public/              Images: speakers, sponsors, partners, venue and 2026 photos
```

## Updating event details

Everything that changes as the 2027 edition takes shape is in **[`lib/site.ts`](lib/site.ts)**. In most cases this is the only file you need to edit.

- **`SITE.dates`** and **`SITE.venue`** are `null` until confirmed. While they are `null`, the site shows "dates to be announced". The dates are set; the venue is still `null`. They look like this:
  ```ts
  dates: { start: '2027-08-26', end: '2027-08-28', label: { en: '26–28 August 2027', fr: '26–28 août 2027' }, short: { en: '26–28 Aug.', fr: '26–28 août' } },
  venue: { name: '…', address: '…, Douala', mapsUrl: 'https://maps.google.com/…' },
  ```
- **`STATUS`** controls each part of the cycle: `cfp`, `tickets`, `financialAid` and `schedule`. Change a value from `'soon'` to `'open'`, `'on-sale'` or `'published'` and the matching buttons and labels on the site update. For example, the home hero only says "Buy tickets" once `tickets` is `'on-sale'`.
- **`LINKS`**, **`SOCIAL`** and **`NAV`** hold external links, social accounts and the main menu.

Conference content lives in [`content/`](content/): the schedule, speakers (photos are in `public/speakers/`), the 2026 recap and the Douala city guide.

### Translations

The header, menu and home hero are in English and French ([`lib/i18n.tsx`](lib/i18n.tsx)). Each visitor's choice is saved on their device. When you add text there, add it to both `en` and `fr`.

## Writing CSS: scope every rule to its page

Next.js keeps a page's CSS loaded after the visitor navigates to another page. Many pages reuse the same class names, so an unscoped rule in one page's stylesheet can restyle the next page.

To prevent this, each page is wrapped in `<PageScope name="…">` (from [`components/ui.tsx`](components/ui.tsx)), which renders a `data-page` attribute. **Every rule in a page stylesheet must start with that page's prefix:**

```css
/* app/venue/venue.css */
:where([data-page~='venue']) .venue-hero {
  padding-block: 64px;
}
```

`:where()` adds no specificity, so the prefix doesn't change which rule wins. It only stops the rule from reaching other pages.

| Stylesheet | Prefix |
| --- | --- |
| `app/home.css` | `home` |
| `app/pages.css`, `app/weave.css` | `inner` (shared by About, Speakers, Sponsors, Report, Attend, Venue) |
| `app/attend/attend.css` | `attend` |
| `app/venue/venue.css` | `venue` |
| `app/agenda/agenda.css` | `agenda` |
| `app/akana/akana.css` | `akana` |
| `app/ubucon/ubucon.css` | `ubucon` |
| `app/guide.css` | `guide` (Tickets, Financial aid, Code of conduct; they also reuse `attend` and `inner`) |
| `app/not-found.css` | `not-found` |

There are two exceptions:
- `globals.css`, `dark-theme.css`, `header.css` and `footer.css` apply site-wide and are not scoped.
- The `.program*` rules in `agenda.css` stay unscoped because the session dialog is rendered outside the page.

CSS Modules (`*.module.css`) are already scoped, so they don't need the prefix.

## Deployment and CI

See the [repository README](../../README.md). Internal links use `components/LangLink.tsx`, which adds the visitor's language; images must go through `next/image` so `lib/imageLoader.ts` can add `/2027`.

## Contributing

1. Create a branch from `main`.
2. Make your change and check it with `npm run dev`, in both light and dark themes and at phone width.
3. Run `npm run typecheck` and `npm run build`.
4. Open a pull request against `main` and describe what changed and why.

Some rules for content:
- Mark unconfirmed dates and venue details as undecided.
- Keep 2026 prices and aid details labelled as the previous edition.
- For visa, entry and health information, link to the official sources (for example the [Cameroon eVisa portal](https://www.evisacam.cm)) and don't present the site as a replacement for them.

Image credits for partner logos are listed in [`public/partners/SOURCES.md`](public/partners/SOURCES.md). The three ticket images in `public/tickets/` (Early bird, Normal rate, On site) are the team's own ticket designs, exported one per file from the Frame 2 artwork; replace them with new exports when the design changes. Photo credits are shown next to the photos on the site.

## Community

[WhatsApp](https://chat.whatsapp.com/Ckc80ophGEH0NJFmZAzDMr) · [Discord](https://discord.gg/mC5zzqGmQ5) · [LinkedIn](https://linkedin.com/company/PythonCameroon) · [YouTube](https://www.youtube.com/@PythonCameroon) · [X](https://x.com/PythonCameroon) · [GitHub](https://github.com/PythonCameroon)
