# HaydenOS project plan

## Phase 1 · OS foundation

- Desktop with a ringed-planet wallpaper, system menus, local clock, left-side shortcuts and an application dock.
- Reusable window manager with drag, resize, focus, minimise, maximise and close. The dock restores minimised windows.
- Mobile home grid with near-full-screen applications. Home retains applications for reopening. Close removes the current application.
- Welcome opens on each page load. The other eight applications show placeholder content.

## Phase 2 · Visual identity and personalisation

- At this phase, Settings offered three themes. Phase 3A.1 records the current appearance and preference model below.
- Cosmic Glass by default, with City After Dark and Liquid Glass selectable in Settings. Each theme pairs original local artwork with a palette for windows, menus, dock and widgets.
- Orbital-star brand mark shared by the system menu bar, Welcome artwork, startup, System Information widget, and browser favicon. A set of nine custom app glyphs appears on desktop shortcuts, mobile Home, the dock, and window title bars.
- Redesigned Welcome window with the original introduction, availability and three application links. Its starting position leaves room for the wallpaper subject on the right.
- My Status, Sticky Note and System Information sit behind application windows on larger desktops. Their content and IDs are configured centrally.
- The dock magnifies the hovered icon and its immediate neighbours on fine pointers. Dots indicate open apps and a brighter pill marks the active one. Windows fade and move slightly as they open, close, minimise or restore.
- Settings applies appearance immediately and saves theme, widget visibility and motion choices in `localStorage`. Startup uses a separate `sessionStorage` entry to play once per browser tab session. System reduced motion suppresses startup and decorative animation.

## Phase 3A · About Me

- Overview brings together the shared personal profile, an original astronaut avatar, biography, interest tags and actions into Projects, Résumé and My Life.
- My Journey presents six expandable milestones, with a Current marker on the next chapter. Education presents the degree, selected study areas and the ACCA capstone summary. Interests presents four personal interests with links to the existing apps.
- `src/apps/about/AboutMe.tsx` owns the internal navigation and scroll layout. `views.tsx` renders the four sections. The sidebar becomes a tab bar in the mobile shell and below 650 CSS pixels of app width. Section selection belongs to the existing window instance, so minimising and restoring keeps the view and closing starts a new Overview.
- `src/content/profile.ts` contains the profile content, milestones and avatar configuration. `src/ui/ProfileAvatar.tsx` renders the configured portrait when one is supplied. See [README.md](README.md#about-me) for editing instructions.

## Phase 3A.1 · Visual identity refinement

- Cosmic Glass is permanent. The existing cosmic wallpaper and purple palette are the active assets. City After Dark and Liquid Glass artwork remains in the repository.
- Native system sans-serif serves the interface and personal content. A shared system monospace stack is available for code, technical identifiers and future Terminal content. Heading weight and size reflect each level of the interface.
- Shared CSS defines a 12px window radius, 8px panel radius, 6px small surface radius, 5px control radius, and 4px tag radius. The same styles define spacing, borders, and shadows.
- Nine original app icons use distinct silhouettes and restrained colours across desktop shortcuts, the dock, mobile Home, the Go menu, and title bars. Lucide supplies interface controls and navigation icons. Use the same object-based approach for future app icons.
- Welcome keeps its introduction, availability and three shortcuts in an open layout. About Me uses an open profile header, a divider-led timeline, a structured degree and ACCA summary, and interest rows with individual accent colours. Use typography, spacing and dividers to organise new app interiors. Use glass, gradients, and glow selectively where they support depth, interaction or the cosmic identity.
- Settings contains widget visibility, startup animation, wallpaper ambience, reduced motion, and preference reset. Legacy appearance keys are removed from saved preferences while widget and motion values carry forward.

## Phase 3A.2 · Final minor cleanup

- About Me uses a text-only profile header with optional photo configuration, a shorter biography, and more personal Journey and Interests copy. Welcome keeps its introduction and actions in a single column.
- The Sticky Note widget presents a read-only **Note to self** checklist, configured with the other widget content. My Status reflects finishing university, and System Information shows the brand, version, and development status.
- Scrollable areas share thin, muted scrollbars. The system draws the scrollbars in high-contrast mode.

## Phase 3B · Projects

- Projects opens a desktop-style library with category filtering, grid and list views, and a compact launcher in narrow windows. Minimising and restoring retain the current project and section. Back to library restores the selected category and view.
- The typed catalog in `src/content/projects.ts` provides each project’s metadata and ordered detail sections. The app in `src/apps/projects/` renders shared content blocks, interactive conceptual diagrams, and local galleries with a keyboard-accessible lightbox. New projects supply their own section labels and blocks through the catalog.
- ACCA distinguishes the team-developed platform from Hayden’s database and cloud contributions. It includes a simplified system architecture and conceptual relational model. The About Me capstone shortcuts open this case study directly.
- The HaydenOS case study describes the implemented browser desktop, development process, and Codex-assisted workflow. See [README.md](README.md#projects) for updating the catalog, adding approved screenshots, and replacing the conceptual ER model.
- Movie Roll Bot documents its Discord commands, movie selection and reaction workflow. Naive Bayes Text Classifier documents the coursework methodology and validation results saved in its public notebook. Both entries use the shared catalog and link to their GitHub source.

## Phase 3C · Technical Skills

- Technical Skills opens from the desktop, dock, Go menu, and mobile Home. Its desktop sidebar becomes a category picker in narrow windows. The active category is stored with the open window and returns on restore.
- [`src/content/skills.ts`](src/content/skills.ts) defines the overview and curated category rows. It distinguishes personal contributions, team technology, coursework, Codex-assisted work, and career interests. Add new skills to the corresponding `skills` list.
- Project references reuse catalog IDs, names and folder colours. An optional section ID opens the relevant evidence in Projects. See [README.md](README.md#technical-skills) for configuration.

## Phase 3D · Résumé

- Résumé uses the existing document icon and launcher routes. It appears between Technical Skills and My Life in the desktop shortcut column.
- The viewer loads React-PDF and the local PDF.js worker when opened, with text and annotation layers, fit-to-width zoom, and page controls for longer CVs. The open window retains page, zoom, and scroll through minimise and restore.
- The toolbar uses the source PDF for download, native viewing, and printing. See [README.md](README.md#résumé) for replacing the document and browser fallbacks.

## Phase 3E · Contact

- Contact uses the existing envelope icon and opens from the dock, Go menu, and mobile Home. The address-book layout provides the approved email, GitHub and LinkedIn profiles, plus an action that opens the existing Résumé app.
- Email supports `mailto`, clipboard copying, and manual copying if the browser blocks clipboard access. External profile links open in a separate tab with opener protection.
- Edit `src/content/contact.ts` to set the GitHub profile, approved email, and optional LinkedIn profile URL. Unconfigured optional methods are hidden. Availability comes from the shared profile. See [README.md](README.md#contact) for editing instructions.

## Phase 4A · My Life Foundation

- My Life uses a photograph-led overview and a simple introductory view for each hobby. Wide desktop windows use two columns. Narrow windows and mobile use one column. The **Photo albums** action opens Gallery through the existing app registry.
- `src/content/life.ts` defines the hobby IDs, titles, summaries and introductions. The initial hobbies share the approved About Me Interests copy, static photographs and configurable focal positions. Add future hobbies in the catalog. Each entry can share an Interest or provide its own description and optional photo. See [README.md](README.md#my-life) for editing instructions.
- About Me passes a typed hobby ID through the existing application launcher. The window store keeps one My Life window, restores it on a deep link, and retains the current hobby and scroll position through minimise and restore. A normal launch after closing starts a new overview.
- The site keeps loading while Résumé has no approved PDF. The viewer accepts the explicit public filename and the build excludes the draft. See [README.md](README.md#résumé) for the publication path.

The introductory views are implemented. The other sections listed here remain planned.

| Hobby | Planned sections |
| --- | --- |
| maimai | Overview, Achievements, Favourite Songs, Gameplay |
| Volleyball | Overview, Highlights, Media |
| Travel | Overview, Destinations, Travel Journal, Media |

Use supplied data for records, achievements, journal entries, dates and captions. Add optional thumbnails to later media entries. Load local videos when requested and require a user action to start playback.

## Phase 4B · Gym & Fitness

- Gym & Fitness opens as a single scrollable page within My Life. It uses the existing Interests cover and configurable focal position, an updated personal introduction, and optional **Gym highlights** with the owner’s media. About Me and the My Life overview use the corrected fitness descriptions.
- `src/content/fitness.ts` configures the introduction, shared cover, and ordered `fitnessMedia` list. Add approved local photos, videos and posters under `src/assets/life/fitness/`. Entries can include a title, description, caption and date. Photos require meaningful alt text. Missing files are skipped and the highlights section stays hidden when the collection is empty. See [README.md](README.md#gym--fitness) for configuration and format and size guidance.
- The shared media gallery uses the existing Projects photo lightbox. Videos use an inline native player and keep their portrait or landscape aspect ratio. Selecting a video loads its file and starts playback. Playback pauses when the player closes or the app is left, minimised or closed.

## Architecture

| Path | Responsibility |
| --- | --- |
| `src/desktop/` | Desktop shell, home screen, menu bar, dock, widgets and startup |
| `src/windows/` | Window frame, React Rnd integration and geometry |
| `src/state/` | Zustand window state, stacking order and persisted preferences |
| `src/apps/` | App registry, Welcome, Settings, About Me, Projects, Technical Skills, Résumé, Contact, My Life and portfolio placeholders |
| `src/content/` | Portfolio copy, project, hobby and media catalogs, technical skills, public contact details, widget configuration and site metadata |
| `src/hooks/`, `src/ui/` | Clock, viewport and motion hooks, plus shared icons, branding, photo viewer and media gallery |
| `src/theme/`, `src/assets/` | Design tokens, Cosmic Glass palette and wallpaper, and logo and avatar artwork |
| `tests/` | Vitest coverage for windows, About Me, Projects, Technical Skills, Résumé, Contact, My Life, preferences and startup eligibility |

Each registry entry defines the application identity, view, label and window constraints. To add an app, add a registry entry and a matching glyph in `AppIcon.tsx`. The dock, Go menu, and mobile grid derive their entries from the registry. See [README.md](README.md#visual-identity) for the shared visual guidelines.

Desktop windows retain their normal rectangles when maximised. The visible geometry is clamped to the workspace, so a wider viewport can restore the previous bounds. The active application fills the mobile workspace at widths of 720 CSS pixels or less and on short touch viewports up to 950 CSS pixels wide. Window state is session-only and resets on refresh.

## Current limitations

- The Cosmic Glass wallpaper crops around its focal point on portrait screens. Wallpaper ambience is a slow light overlay.
- Preferences are browser-local. Browser settings that block storage leave preferences available for the current page.
- ACCA awaits approved screenshots, the actual ER diagram, and any shareable supporting documents or links.
- Terminal and Gallery still use the Phase 1 placeholder content.
- Gym & Fitness includes its introduction, cover, and approved silent lifting clips. Further gym photographs and clips can be added after review. The other hobby views have introductory copy and cover photographs.

## Later phases · Pending review

- Later Phase 4 work adds detailed maimai, Volleyball, Travel and Gallery experiences as content becomes available.
- Add terminal commands once their scope and content are approved.
- Consider portrait wallpaper variants and additional widgets as approved content becomes available.
- Configure GitHub Pages publication after approval.

## Phase 7 · Deferred content and media review

- Add further approved gym photographs and clips as available.
- Add other personal hobby photographs and videos.
- Add additional project screenshots.
- Add approved ACCA diagrams and supporting materials.
- Optimise media and review public content and privacy, including embedded metadata.
