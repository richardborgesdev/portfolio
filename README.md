# Richard Borges · Portfolio

My personal site: CV on the home page and my study notes in **Learning Hubs**.

🌐 https://richardborgesdev.github.io/portfolio/

## How it works

- Built with [Docusaurus](https://docusaurus.io/) 3 and deployed to GitHub Pages on every push to `main` (`.github/workflows/deploy.yml`).
- **Home** (`src/pages/index.tsx`): a React page with the CV.
- **Learning Hubs** (`/learning-hubs`): rendered from the [`hubs`](https://github.com/richardborgesdev/hubs) repository, mounted as a git submodule in `learning-hubs/hubs`. Everything specific to that integration (excluded paths, link rewriting, sidebar labels, edit links) lives in `learning-hubs.config.ts`.

## Local development

Requires Node.js 26 and pnpm 12 (the exact version is in `packageManager` in `package.json`).

```sh
git clone --recurse-submodules git@github.com:richardborgesdev/portfolio.git
cd portfolio
pnpm install
pnpm start        # http://localhost:3000/portfolio/
```

Other scripts: `pnpm build`, `pnpm serve`, `pnpm typecheck`, `pnpm lint` ([oxlint](https://oxc.rs/docs/guide/usage/linter)) and `pnpm format` ([oxfmt](https://oxc.rs/docs/guide/usage/formatter)).

To pull the latest content from `hubs`: `pnpm update-submodules`.
