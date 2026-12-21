# Yevhen Kharchenko — Full-Stack Developer

Personal portfolio built with Next.js App Router, React and strict TypeScript. Stage 1 provides a static placeholder homepage.

## Local development

Use Node.js 24 LTS and npm. Run `npm ci` to install locked dependencies, then `npm run dev` to start development at <http://localhost:3000>.

## Commands

| Command                | Purpose                                 |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Start development with Turbopack        |
| `npm run build`        | Create a production build               |
| `npm start`            | Serve the production build              |
| `npm run lint`         | Run ESLint                              |
| `npm run typecheck`    | Check TypeScript without emitting files |
| `npm run format`       | Apply Prettier                          |
| `npm run format:check` | Check formatting                        |

## Project screenshots

Run `node scripts/prepare-projects.mjs <source-directory>` from the repository root with Node.js 24 after `npm ci`. Keep the original 1440?900 `<project-id>-desktop.png` captures and 390?844 `aqua-track-mobile.png` outside the repository. The script crops scrollbar strips and regenerates the responsive WebPs in `public/images/projects/` using widths from `src/data/projects.ts`.
