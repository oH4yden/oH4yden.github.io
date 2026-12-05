# HaydenOS

HaydenOS is Hayden’s personal portfolio presented as an interactive desktop. Phase 3A.1 refines the Cosmic Glass desktop, Welcome, About Me, and Settings with native system typography, sharper window chrome, and original desktop-style icons.

Phase 3A.2 simplifies Welcome and About Me, updates the personal copy and desktop widgets, and gives application scrollbars a subtler treatment with system styling in high-contrast mode.

## Local development

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

If Vite is already running, refresh its local URL to see the changes. To review the production output locally, run the following commands.

```sh
npm run build
npm run preview
```

The build writes static files to `dist/`. Vite bundles the wallpaper and logo URLs with a relative base so the same output works from a GitHub Pages subdirectory.

## Desktop preferences

Open **Settings** from the dock, the **Go** menu, or the mobile Home screen. Visitors can toggle each widget, disable startup or wallpaper ambience, reduce motion, and restore defaults. Preferences are stored in the browser’s `localStorage`. Earlier saves retain their widget and motion choices when the obsolete appearance fields are removed. The operating system’s reduced-motion setting takes precedence.

Startup runs for about 1.75 seconds on the first load of a browser tab session. **Skip startup** or `Esc` opens the desktop immediately. Reload the page in the same tab to preview the returning-visitor experience. Open the Vite URL in a new tab without an opener to preview a fresh session. Startup is skipped when reduced motion is active or session storage is unavailable.

The widgets appear on desktops wider than 1120 CSS pixels and taller than 635 CSS pixels. Add future widgets by registering an ID and title in `src/content/widgets.ts` and rendering its body in `src/desktop/DesktopWidgets.tsx`. Settings picks up the new visibility switch from the registry.

Edit the **Note to self** title and its checklist in `widgetContent.stickyNote` in [`src/content/widgets.ts`](src/content/widgets.ts). Each item has a label and a `completed` flag. The note is read-only on the desktop and uses the **Sticky Note** visibility switch in Settings.

## Visual identity

Cosmic Glass is the permanent HaydenOS theme. Its original planet wallpaper and purple palette carry the desktop’s character. App interiors use open layouts, dividers, and compact rows, with bordered panels for content that benefits from grouping. Glass and shadows provide depth around desktop chrome and windows. New apps should follow this hierarchy, keep decorative gradients and glow selective, and let Hayden’s content lead.

| To maintain | Edit |
| --- | --- |
| Cosmic Glass identity | [`src/theme/themes.ts`](src/theme/themes.ts) |
| Active wallpaper URL, crop, colours and glass surfaces | [`src/theme/palettes.css`](src/theme/palettes.css) |
| System sans-serif and monospace stacks, type weights, spacing, radii and shadows | [`src/theme/index.css`](src/theme/index.css) |
| Local wallpaper files | [`src/assets/wallpapers/`](src/assets/wallpapers/) |
| Orbital-star logo and favicon | [`src/assets/haydenos.svg`](src/assets/haydenos.svg) and [`src/ui/Brand.tsx`](src/ui/Brand.tsx) |
| Original app SVGs shared by shortcuts, dock, mobile Home, Go menu and window titles | [`src/ui/AppIcon.tsx`](src/ui/AppIcon.tsx) |
| Widget titles and personal copy | [`src/content/widgets.ts`](src/content/widgets.ts) and [`src/content/portfolio.ts`](src/content/portfolio.ts) |
| Site version and display status | [`package.json`](package.json) and [`src/content/site.ts`](src/content/site.ts) |

Use the shared radius scale for new surfaces. Windows use 12px, larger panels use 8px, menus and small surfaces use 6px, controls use 5px, and tags use 4px. Reserve circular shapes for avatar frames, window controls, and status indicators. App icons use simple, recognizable objects with individual colours. Keep Lucide for navigation and controls.

## About Me

Open **About Me** from the desktop, dock, mobile Home screen, or Welcome’s **Get to know me** button. The app has four sections within the same window. Narrow windows show a tab bar, and the content scrolls independently of the navigation. Use the arrow keys to switch sections when a tab is focused, or `Home` and `End` to jump to the first or last tab. Closing the window starts a fresh Overview the next time it opens.

Edit [`src/content/profile.ts`](src/content/profile.ts) to update the biography, study areas, capstone summary, journey milestones, interests and avatar. Add new journey entries to `journey` with unique IDs. Set `current: true` on the chapter you want to mark as current. The Welcome window and status widget reuse the shared profile fields.

The Overview header is text-only by default. To add a real photograph, import a local image such as `src/assets/hayden-lau.webp` in `profile.ts` and replace the `null` avatar value with `{ src: portrait, alt: 'Hayden Lau' }`, where `portrait` is the imported image. Add `position: '50% 35%'` to shift the crop upwards. The reusable [`ProfileAvatar`](src/ui/ProfileAvatar.tsx) component reads this configuration by default.

About Me opens Projects from Overview and Interests. The capstone links in My Journey and Education open the ACCA project directly. Contact (3E) is the remaining Phase 3 app. See [PROJECT_PLAN.md](PROJECT_PLAN.md) for its scope.

### Interests photographs

Copy your own static WebP photographs into `src/assets/interests/`. Use `gym.webp` for Gym & Fitness, `maimai.webp` for Rhythm Games, `travel.webp` for Travel, `technology.webp` for Technology & Personal Projects, and `volleyball.webp` for Volleyball. Each matching file is picked up automatically. Replace a photo by overwriting its file with the same name. Restart Vite after adding photos if its development server is already running.

The default crop centres each photo. To adjust one crop, edit its `interestPhoto` call in [`src/content/profile.ts`](src/content/profile.ts). For example, `interestPhoto('gym.webp', '60% 35%')` shifts the focus to the right and upwards. The same entry contains its copy, accent colour and application destination. The optional `destination.section` is reserved for the dedicated hobby views.

Add another interest by appending an entry with a unique `id` to `interests` in `profile.ts`. Panels are numbered in the order they appear in that list.

## Projects

Phase 3B adds a file-manager-style library for **ACCA Capstone Platform**, **HaydenOS**, **Movie Roll Bot**, and **Naive Bayes Text Classifier**. Open **Projects** from the desktop, dock, Go menu, mobile Home, or Welcome. Filter by category and switch between grid and list. Back to library restores the active filter and view. Minimising the window retains its current project and section.

The application reads its catalog from [`src/content/projects.ts`](src/content/projects.ts). To add a project, add an entry with a unique `id`, its library metadata, and an ordered `sections` array. Each section needs a unique `id`, a visible `label`, and the content `blocks` it uses. The first section opens by default and includes the project description and optional project facts. Sections such as Methodology, Results, Features, or Demonstration can use the same text, list, facts, diagram, gallery, and link blocks. The sidebar and detail tabs derive their entries from this configuration.

- Add approved images to `src/assets/projects/`, import them in the catalog, and provide each gallery item with its imported `src`, descriptive `alt`, and `caption`. The lightbox supports arrow keys and Escape.
- To replace ACCA’s conceptual database model, import the approved ER image into `accaErImages` and remove the conceptual `diagram` block from ACCA’s Database section. Use `accaSupportingLinks` for an approved ER document or other supporting material. Update the diagram heading and caption to match the supplied asset.
- ACCA is awaiting approved screenshots, the actual ER diagram, and any shareable links or supporting documents. The existing conceptual diagrams describe the system and data relationships at a high level.

## Technical Skills

Open **Technical Skills** from the desktop, dock, **Go** menu, or mobile Home. The app opens to Overview and remembers the selected category while minimised. Use **Up**, **Down**, **Home**, and **End** in its desktop sidebar. Narrow windows and mobile use a category picker.

Edit [`src/content/skills.ts`](src/content/skills.ts) to maintain the technical profile and skill inventory. Update `skillsProfile.coreTechnologies` to change the technologies shown in Overview. Add a row to a category’s `skills` list with an `id` unique within that category, a `name`, and a description grounded in real experience. Use `context` to distinguish team contributions, coursework, personal projects, and areas to explore.

Add related evidence in `projectReferences`. Each reference uses an existing `projectId` and can specify one of that project’s `sectionId` values. For example, `{ projectId: 'naive-bayes-text-classifier', sectionId: 'results' }` opens Results in Projects. The app uses the catalog’s project names and folder colours and opens the first section when the reference has only a project ID.

## Résumé

Open **Résumé** from the desktop between Technical Skills and My Life, or from the dock, **Go** menu, mobile Home, Welcome, or About Me. The viewer loads React-PDF and its bundled PDF.js worker on demand. It renders one page at a time with selectable text and document links. The toolbar provides zoom, fit to width, and page navigation for longer documents. Minimising the window retains the current view.

The toolbar downloads or opens the source PDF directly. **Print résumé** uses the native print preview in desktop Chrome with inline PDF viewing enabled. The app offers the same path in desktop Edge. On other browsers, Print opens the original so you can use the browser’s Print command. If an inline preview fails, **Open original PDF** and **Download PDF** are still available.

Replace `src/assets/resume/Hayden-Lau-CV.pdf` with the approved source PDF. The app displays and downloads that file as supplied. Change the configured display and download names in [`src/content/resume.ts`](src/content/resume.ts) if needed. Review the replacement’s visible content, links, and metadata before publication.

## Checks

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

See [PROJECT_PLAN.md](PROJECT_PLAN.md) for the architecture, current limitations, and remaining development phases.
