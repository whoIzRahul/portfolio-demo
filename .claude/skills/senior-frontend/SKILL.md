---
name: senior-frontend
description: Frontend development skill for this portfolio project. Covers Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Redux Toolkit + redux-persist, feature-sliced architecture, FetchClient, and Either/Result pattern. Use when adding features, scaffolding new modules, analyzing the bundle, or reviewing frontend code.
---

# Senior Frontend

Toolkit for developing features in this Next.js 16 + Redux Toolkit portfolio project.

## Stack

- **Framework:** Next.js 16 (App Router, standalone output in prod)
- **UI:** React 19 + Tailwind CSS v4
- **State:** Redux Toolkit + redux-persist (per-feature persist configs)
- **HTTP:** Custom `FetchClient` with Either/Result pattern
- **Theming:** next-themes
- **Tooling:** TypeScript strict, ESLint, Prettier, Husky, commitlint (conventional commits)

## Scripts

```bash
# Generate a new feature module (feature-sliced structure)
python .claude/skills/senior-frontend/scripts/frontend_scaffolder.py <FeatureName>

# Generate a standalone component inside an existing feature
python .claude/skills/senior-frontend/scripts/component_generator.py <FeatureName> <ComponentName>

# Analyze .next build output for chunk sizes
python .claude/skills/senior-frontend/scripts/bundle_analyzer.py
```

## Project Commands

```bash
yarn dev          # Dev server
yarn build        # Production build
yarn lint:fix     # ESLint auto-fix
yarn type-check   # TypeScript check
yarn validate     # lint + type-check + build (run before merging)
yarn commit       # Commitizen interactive commit
```

## Architecture Summary

See `references/react_patterns.md` for the feature-sliced module pattern and hook conventions.
See `references/nextjs_optimization_guide.md` for App Router, React Compiler, and rendering decisions.
See `references/frontend_best_practices.md` for path aliases, barrel exports, auth tokens, and commit flow.
