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

About Me opens Projects from Overview and the Technology & Personal Projects interest. The capstone links in My Journey and Education open ACCA directly. The other four Interests panels open their corresponding hobbies inside My Life.

### Interests photographs

Copy your own static WebP photographs into `src/assets/interests/`. Use `gym.webp` for Gym & Fitness, `maimai.webp` for Rhythm Games, `travel.webp` for Travel, `technology.webp` for Technology & Personal Projects, and `volleyball.webp` for Volleyball. Each matching file is picked up automatically. Replace a photo by overwriting its file with the same name. Restart Vite after adding photos if its development server is already running.

The default crop centres each photo. To adjust one crop, edit its `interestPhoto` call in [`src/content/profile.ts`](src/content/profile.ts). For example, `interestPhoto('gym.webp', '60% 35%')` shifts the focus to the right and upwards. My Life uses the same photo and focal position for its hobby cover. The interest entry also contains its copy, accent colour and destination. Use `{ app: 'life', options: { hobbyId: 'fitness' } }` to open a specific My Life hobby.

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

After approving a PDF’s visible content, links, and metadata for publication, save it as `src/assets/resume/Hayden-Lau-CV.public.pdf`. The app displays that file as supplied and downloads it as `Hayden-Lau-CV.pdf`. Update the display and download names in [`src/content/resume.ts`](src/content/resume.ts) if needed. The viewer shows an unavailable message while the approved file is absent. The draft path `src/assets/resume/Hayden-Lau-CV.pdf` is excluded from the site build and blocked by the Vite development server.

## Contact

Open **Contact** from the dock, **Go** menu, or mobile Home. Use the email link to open your mail client or the copy control to copy the address. If clipboard access is unavailable, Contact selects the address in a read-only field for manual copying. GitHub and LinkedIn open in new tabs. The Résumé row opens the existing HaydenOS viewer.

Edit [`src/content/contact.ts`](src/content/contact.ts) to update the GitHub profile and any public contact details. Set `email` only to an address approved for publication and set `linkedinUrl` to a supplied HTTPS profile URL. Omit either field to hide its row. Edit `profile.availability` in [`src/content/profile.ts`](src/content/profile.ts) to update the shared availability text.

## My Life

Open **My Life** from the desktop, dock, **Go** menu, or mobile Home. The overview leads to Gym & Fitness, maimai, Volleyball, and Travel. Select **Back to My Life** from a hobby to return to the overview. Minimising keeps the current view and scroll position. Closing opens a fresh overview next time. About Me can open a hobby directly in the same window, including when it is minimised. **Photo albums** opens the existing Gallery app.

Edit [`src/content/life.ts`](src/content/life.ts) to update the overview summaries. The hobby covers share photographs and focal positions with Interests in [`src/content/profile.ts`](src/content/profile.ts). The maimai, Volleyball, and Travel introductions share their Interests copy and display the full photograph. If a cover is missing, the panel still opens its hobby.

Add a hobby by appending an entry to `hobbyEntries` with a unique `id`, a `name`, a short `summary` and an `overview`. Use `fromInterest` for an entry that shares an existing Interest or supply `overview: { description: '…' }` and an optional `cover` with `src`, `alt`, and `position`. The overview and internal navigation pick up its new ID automatically. If it also belongs in About Me, set the Interest’s destination options to that ID.

### Gym & Fitness

The Gym & Fitness page is a single scrollable view with its original cover, a personal introduction, and optional **Gym highlights**. Edit the introduction and cover alt text in [`src/content/fitness.ts`](src/content/fitness.ts). The cover file and focal position come from the Gym & Fitness entry in [`src/content/profile.ts`](src/content/profile.ts).

1. Add approved photographs, lifting videos, and any video posters to `src/assets/life/fitness/`. Create the folder if it is absent. Use lowercase `.webp`, `.jpg`, `.jpeg`, `.mp4`, or `.webm` extensions.
2. Append an entry to `fitnessMedia` in [`src/content/fitness.ts`](src/content/fitness.ts). Give it a unique `id`, a `title`, and a `file` matching the local filename. Use `type: 'photo'` with meaningful `alt` text, or `type: 'video'` with an optional `posterFile`. Set `dimensions` to the media's original `width` and `height` in pixels to place it in the matching layout. The gallery preserves the configured order within each orientation.
3. Add `description`, `caption`, or `date` when available. Use `YYYY-MM-DD` for dates. Captions can describe the context or an achievement if you have approved the details for sharing. Entries with missing files are skipped.

Select a photograph to enlarge it. Use **Escape** to close the viewer and the arrow keys to move between photos. Select **Watch** to load and play a video. The native controls support pausing, seeking, volume, and full screen where available. Playback pauses when the player is closed or My Life loses focus, changes hobby, is minimised, or is closed.

For personal photos, use optimised WebP or JPEG and aim for about 200–600 KB. For video posters, aim for 80–200 KB. For short lifting clips, use H.264 MP4 with web playback enabled, keep the original orientation, and aim for about 5–25 MB per clip. Trim clips and use 720p or 1080p as appropriate. Check the combined size as the media collection grows. [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

Detailed maimai, Volleyball and Travel sections and the Gallery application are planned for later phases. See [PROJECT_PLAN.md](PROJECT_PLAN.md#phase-7--deferred-content-and-media-review) for deferred media work.

## Checks

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

See [PROJECT_PLAN.md](PROJECT_PLAN.md) for the architecture, current limitations, and remaining development phases.
