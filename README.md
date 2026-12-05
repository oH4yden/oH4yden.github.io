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

The remaining Phase 3 apps are Projects (3B), Technical Skills (3C), Résumé (3D), and Contact (3E). About Me’s links currently launch the existing Projects, Résumé and My Life windows. See [PROJECT_PLAN.md](PROJECT_PLAN.md) for their scope.

## Checks

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

See [PROJECT_PLAN.md](PROJECT_PLAN.md) for the architecture, current limitations, and remaining development phases.
