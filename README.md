# Abstract Technology AI website

Product site for the AI Assistant and AI Studio, served at <https://abstract-technology.ai>. React, Vite and TanStack Router, hosted on GitHub Pages.

## Development

```bash
corepack enable
pnpm install   # also installs the Git hooks
pnpm dev       # http://localhost:5173
```

Use pnpm only: npm is rejected through `engines`, and Corepack reads the version from `packageManager`. VS Code users get launch configurations and recommended extensions from `.vscode/`.

## Checks

`pnpm check` runs the Prettier and oxlint checks and the tests, `pnpm build` includes the type check. The pre-commit hook lints and formats staged files, the pre-push hook runs both commands, and pull requests run them as the `Lint` and `Build` jobs.

## Deployment

A push to `main` builds `dist/` and deploys it to GitHub Pages (`.github/workflows/deploy.yml`). There are no preview deployments. `main` is protected: changes go through a pull request.

The domain is set in the repository's Pages settings and DNS is in AWS Route 53.
