# Yevhen Kharchenko — Full-Stack Developer Portfolio

**[Live Portfolio](https://yevhenkharchenko.vercel.app/)**

This personal portfolio showcases six web projects, describes my freelance experience, and provides contact details and a downloadable résumé.

## Features

- Responsive layouts with semantic HTML, skip navigation, and visible keyboard focus.
- An interactive Canvas 2D hero surface generated procedurally. Nearby dots shift and reflect orange light as the pointer moves.
- Demand-driven rendering that stops when the surface settles. The surface stays still on touch devices and when visitors prefer reduced motion.
- Responsive WebP project previews generated with Sharp. The browser selects an image based on display size and pixel density.
- A statically prerendered homepage with Open Graph and Twitter Card metadata.

## Technology stack

Next.js App Router, React, strict TypeScript, CSS Modules, Canvas 2D, and Sharp.

## Local development

Use Node.js 24 LTS and npm. From the repository root, install the locked dependencies and start the development server.

```sh
npm ci
npm run dev
```

Open <http://localhost:3000>. To preview the production build locally, stop the development server and run the following commands.

```sh
npm run build
npm start
```

### Code quality

| Command                | Purpose                                 |
| ---------------------- | --------------------------------------- |
| `npm run lint`         | Run ESLint                              |
| `npm run typecheck`    | Check TypeScript without emitting files |
| `npm run format:check` | Check formatting with Prettier          |
| `npm run format`       | Apply Prettier formatting               |

## Configuration

Set `PORTFOLIO_ORIGIN` to the public HTTPS origin (`https://<domain>`) before building. Next.js uses it to generate the absolute URL for `/social-preview.png`. If unset, the page omits social image tags. Local development works without it.

### Regenerating project previews

The generated previews are included in the repository. To regenerate them, keep the original PNG screenshots in a separate directory outside the repository.

- Desktop, one per project — `<project-id>-desktop.png` at 1440 × 900 pixels
- AquaTrack mobile — `aqua-track-mobile.png` at 390 × 844 pixels

After `npm ci`, run this command from the repository root, replacing the placeholder with the source directory.

```sh
node scripts/prepare-projects.mjs "<source-directory>"
```

The script validates dimensions, crops scrollbar strips where needed, and writes WebP variants to `public/images/projects/` using widths defined in `src/data/projects.ts`.

## Deployment

Import the GitHub repository into Vercel, select the Next.js preset, and set `PORTFOLIO_ORIGIN` for Production. Deploy from `main`. Rebuild after changing the origin.
