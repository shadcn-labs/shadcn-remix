# Contributing to shadcn-remix

Thanks for your interest in contributing! For local setup, development commands, and project structure, see [DEVELOPMENT.md](./DEVELOPMENT.md).

## Before opening a pull request

Every pull request must be tied to an issue. Before opening a PR, search the existing issues, discussions, and pull requests so you do not duplicate active work. If there is no existing issue, open one with the relevant template and describe the problem, use case, or bug reproduction.

For non-trivial changes, wait for discussion on the issue before investing in the implementation. The goal is to agree that the problem is real and that the proposed direction fits shadcn-remix before review shifts to code.

To avoid PRs that are unlikely to be reviewed or merged:

- Do not send broad rewrites, style-only churn, or formatting-only changes unless a maintainer asked for them.
- Do not bundle unrelated fixes or refactors into one PR. Split them so each PR has one reviewable purpose.
- Do not change public behavior based only on a hypothetical use case. Include a concrete user story, reproduction, or test that shows the need.
- Do not claim an issue silently. Comment before starting work, and check the thread first in case someone else is already working on it.

## Adding a new component

1. Port the shadcn/ui (`new-york-v4`) source to `app/ui/<component-name>.tsx`: same exported names, props, variants and `data-*` attributes. `className` becomes `mix`; `asChild` becomes an exported style recipe such as `buttonVariants()`.
2. Use `@remix-run/ui` primitives for behavior where one exists.
3. Port the shadcn examples to `app/actions/docs/components/public/examples/<example-name>.tsx`, one per file.
4. Write the page in `app/actions/docs/components/content/<component-name>.md`, using an existing page as a template (see "Docs content" in DEVELOPMENT.md). The sidebar and registry pick it up automatically.
5. Compare each example at `/view/<example-name>` with `https://ui.shadcn.com/view/new-york-v4/<example-name>`, in light and dark mode.

## Code style

- Use TypeScript for all components
- Follow the existing patterns in the codebase (see [AGENTS.md](./AGENTS.md))
- Translate Tailwind classes exactly, one `css()` declaration per utility
- Reference CSS custom properties (`--background`, `--primary`, etc.) for theming

## Submitting a pull request

1. Fork the repo and create a branch from `main`.
2. Link the issue where the change was discussed and agreed on.
3. Make your change, including tests and docs where relevant.
4. Sign off every commit with `git commit -s`.
5. Make sure `pnpm check`, `pnpm typecheck`, and `pnpm test` pass (`pnpm fix` formats and fixes lint issues).
6. Open the PR with a clear description of the problem and solution.

## Developer Certificate of Origin (DCO)

All contributions are made under the [Developer Certificate of Origin](https://developercertificate.org/). Every commit must include a `Signed-off-by` line matching the commit author's name and email:

```text
Signed-off-by: Jane Doe <jane.doe@example.com>
```

Add it automatically with:

```bash
git commit -s -m "your commit message"
```

If you forget, amend the last commit:

```bash
git commit --amend -s --no-edit
```

To sign off a series of commits, rebase with `--signoff`:

```bash
git rebase --signoff main
```

## Reporting bugs and requesting features

Please use the [issue templates](https://github.com/shadcn-labs/shadcn-remix/issues/new/choose).

## Code of conduct

This project follows the [Code of Conduct](./CODE_OF_CONDUCT.md). By participating, you agree to uphold it.

## Questions?

Join the [Discord](https://discord.com/invite/N6G36KhYK4) or open an [issue](https://github.com/shadcn-labs/shadcn-remix/issues).
