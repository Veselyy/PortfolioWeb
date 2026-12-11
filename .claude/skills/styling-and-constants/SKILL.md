---
name: styling-and-constants
description: Use when adding or changing styles, colours, sizes, spacing, hover/focus effects, section ids, localStorage keys, env flags, form rules or user-facing strings in PortfolioWeb components — anywhere a hardcoded value or inline sx/CSS might be written.
---

# Styling and constants in PortfolioWeb

## Overview

Components don't hold magic values and don't hold content: no text, labels, aria strings or
`.md?raw` imports inside `src/components/` — they read everything from `src/data/` by `lang`. Every shared or meaningful value has one home; the
component's local `styles` object only composes them plus its own one-off layout.

## MUI and shadcn/ui side by side

The site is moving from MUI to shadcn/ui. Until it is done:

- **shadcn parts** (so far the whole contact section, `Footer.tsx` and `footer/`, and the
  `Separator`s between sections in `App.tsx`) use
  the components in `src/components/ui/` (add new ones with `pnpm dlx shadcn add <name>`;
  check the result, as the CLI once imported `cn` from an npm package instead of `@/lib/utils`),
  Tailwind classes in `className` and `lucide-react` icons. Import them via the `@/` alias.
- **Colours for shadcn** are the CSS variables in `src/index.css` (`--background`, `--primary`,
  `--destructive`, …). They mirror `PALETTE` in `tokens.ts`: change a colour in both places.
  Use the Tailwind names (`bg-primary`, `text-destructive`), never a hex value in `className`.
- **Breakpoints** in Tailwind match MUI (`sm` 600, `md` 900, `lg` 1200, `xl` 1536).
- Tailwind runs **without preflight** (it would restyle MUI). Plain elements in shadcn parts keep
  browser defaults, so reset them yourself (e.g. `m-0` on a `<p>`). The `[data-slot]` reset in
  `index.css` already covers the `ui/` components.
- Dark mode: `ThemeModeProvider` toggles the `.dark` class on `<html>`; use `dark:` variants.
- Don't mix in one component: a shadcn part doesn't use `sx`/MUI components, an MUI part doesn't
  use Tailwind classes.
- Inside an MUI `Stack` (e.g. `PageSection`), the Stack's own CSS resets its children's margins
  and wins over Tailwind, so `mx-auto` does nothing there: centre a child with `self-center`.
- Texts still come from `src/data/` and constants from `src/constants/`, in both worlds.

## Where does the value go?

| Value                                                                                                                               | File                                                                                                     |
| ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Colour, font weight, radius, touch target, focus ring, hover scale, blur/alpha, switch sizes, scroll timing, page shell widths      | `src/theme/tokens.ts`                                                                                    |
| A repeated `sx` pattern (bold title, link row, hover scale + focus ring, bullet list, visually hidden, black/white contrast colour) | `src/theme/sharedStyles.ts`                                                                              |
| MUI palette / typography / component overrides                                                                                      | `src/theme/theme.ts` (`createAppTheme`)                                                                  |
| Font stack, mobile navbar offset, anything that must be plain CSS                                                                   | `src/index.css` (CSS variables in `:root`)                                                               |
| Section / landmark ids, `#hrefs`, heading ids for `aria-labelledby`                                                                 | `src/constants/sections.ts` (`SECTION_IDS`, `sectionHref`)                                               |
| localStorage keys, default language / theme                                                                                         | `src/constants/preferences.ts`                                                                           |
| `.env` flags (`IS_OPEN_TO_WORK`)                                                                                                    | `src/constants/env.ts`                                                                                   |
| Contact form name, submit URL, validation rules                                                                                     | `src/constants/contactForm.ts`                                                                           |
| `target="_blank"` + `rel`                                                                                                           | `src/constants/links.ts` (`EXTERNAL_LINK_PROPS`)                                                         |
| Header `?role=` query param name and default role                                                                                   | `src/constants/headerRole.ts`                                                                            |
| Section copy (cs/en)                                                                                                                | `src/data/*Content.ts`, `src/content/*.md`                                                               |
| Markdown content (`?raw` imports)                                                                                                   | `src/data/*Markdown.ts` / `workApproachContent.ts` (not `aboutMeContent.ts`: CV script loads it in Node) |
| Language switch codes `CS` / `EN`                                                                                                   | `src/data/languageSwitcherText.ts`                                                                       |
| Small UI strings: aria labels, skip link, nav, quote marks                                                                          | `src/data/uiText.ts` (`UI_TEXT[lang]`)                                                                   |
| Form strings                                                                                                                        | `src/data/contactFormText.ts`                                                                            |

**Stays local in the component:** a layout value used by that component only (e.g. `width: { md: '25%' }`),
kept in its `const styles = { ... } as const` at the top of the file.

## Component structure

A top-level section file (`Header.tsx`, `AboutMe.tsx`, `Projects.tsx`, `Footer.tsx`,
`WorkApproach.tsx`) only reads data by `lang` and composes subcomponents from its own folder
(`header/`, `aboutMe/`, `projects/`, `footer/`, `navbar/`). Wrap a page section in
`common/PageSection.tsx` (landmark + id + centred `<h2>`) instead of repeating that markup.

- New visual block inside a section → new file in that section's folder, content passed as props.
- Section-only helpers/types → next to the components (`aboutMe/education.ts`); styles shared by
  several files of one section → `<section>/styles.ts`.
- Prop types for content are written out structurally (`title: string`), not
  `(typeof X_CONTENT)['cs'][...]` — `as const` makes cs/en literal types incompatible.
- Asset URLs from a subfolder: `new URL('../../assets/<file>', import.meta.url)` (template literal with the file name).

## Pattern

```tsx
import { bold, interactiveScale, linkRow } from '../theme/sharedStyles';
import { TOUCH_TARGET_SIZE } from '../theme/tokens';

const styles = {
  title: bold,
  link: { ...linkRow, ...interactiveScale, minHeight: TOUCH_TARGET_SIZE, textDecoration: 'none' },
} as const;
```

Numbers in `sx` spacing props are MUI units (1 = 8px); strings are literal CSS.

## Common mistakes

- Writing `fontWeight: 700`, `'50%'` radius, `outline: '1px solid currentColor'` or
  `scale(1.1)` inline instead of `bold`, `RADIUS.circle`, `FOCUS_OUTLINE`, `interactiveScale`.
- `import.meta.env.VITE_IS_OPEN_TO_WORK === 'true'` in a component — use `IS_OPEN_TO_WORK`.
  (vite.config.ts and Playwright specs keep reading the env var directly; they can't use it.)
- A `const LABELS = { cs, en }`, JSX text like `EN`, or an `import x from '../content/*.md?raw'`
  inside a component — move it to `src/data/`.
- Hardcoded `id="about-heading"` — use `sectionHeadingId(SECTION_IDS.about)`.
- Renaming a section id without updating the selector list in `src/index.css`.
- Changing the Netlify form name without updating the shadow `<form>` in `index.html`.
- Adding an import to `aboutMeContent.ts`, `contact.ts` or `projectsContent.ts` without a `.ts`
  extension — `scripts/generate-cv.ts` loads them with Node's strip-types, which needs it.

## Verify

`pnpm exec tsc -b && pnpm lint && pnpm test` (Playwright includes axe contrast checks).
