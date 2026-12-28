# eslint-config-silvecor

A shareable ESLint flat config.

## Layout

- `src/factory.ts`: `silvecor(options)` entry point.
- `src/modules/`: one file per feature. Each exports a function returning `FlatConfig[]` with a typed `Options` interface where options exist. Register in `src/modules/index.ts`.
- `src/globs.ts`: reusable shared file globs.
