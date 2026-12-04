# HaydenOS project plan

## Phase 1 · OS foundation

- Desktop with an original ringed-planet wallpaper, system menus, local clock, left-side shortcuts and an application dock.
- Reusable window manager with drag, resize, focus, minimise, maximise and close. The dock restores minimised windows.
- Mobile home grid with near-full-screen applications. Home retains applications for reopening. Close removes the current application.
- Welcome opens on each page load. The other eight applications show placeholder content.

## Architecture

| Path | Responsibility |
| --- | --- |
| `src/desktop/` | Desktop shell, home screen, menu bar and dock |
| `src/windows/` | Window frame, React Rnd integration and geometry |
| `src/state/` | Zustand window state and stacking order |
| `src/apps/` | Registry, Welcome and placeholder views |
| `src/content/` | Portfolio copy and personal-interest labels |
| `src/hooks/`, `src/ui/` | Local clock, viewport measurement and shared application icons |
| `src/theme/`, `src/assets/` | Tailwind and CSS theme tokens, plus original wallpaper |
| `tests/` | Vitest coverage for window state and viewport geometry |

Each registry entry defines the application identity, view, label, icon and window constraints. To add an application, add its ID and registry entry. The dock and mobile grid derive their entries from the registry.

Desktop windows retain their normal rectangles when maximised. The visible geometry is clamped to the workspace, so a wider viewport can restore the previous bounds. At widths of 720 CSS pixels or less, the active application fills the mobile workspace. Window state is session-only and resets on refresh.

## Later phases · Pending review

- Add approved biographical, project and résumé content.
- Build personal-interest and gallery experiences using supplied records and media.
- Add terminal commands, contact information and desktop preferences once their scope and content are approved.
- Configure GitHub Pages publication after approval.
