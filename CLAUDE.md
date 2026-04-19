# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
yarn dev          # Start dev server at localhost:3000
yarn build        # Production build (standalone output)
yarn lint         # ESLint
yarn lint:fix     # ESLint with auto-fix
yarn format       # Prettier write
yarn format:check # Prettier check
yarn type-check   # TypeScript (no emit)
yarn validate     # lint + type-check + build
yarn commit       # Commitizen interactive commit (conventional commits enforced by commitlint)
```

No test framework is configured yet (`yarn test` is a no-op).

## Architecture

### Feature-sliced structure

New domain areas live under `src/features/<name>/` and follow this layout:

```
features/<name>/
  components/   # UI components for the feature
  hooks/        # Custom hooks (consume store via typed hooks)
  store/        # slice, selectors, persist config
  types/        # Feature-specific types
  index.ts      # Public barrel export
```

Add the feature's reducer to `src/store/rootReducer.ts` (wrapped in `persistReducer` if persistence is needed).

### Redux store

- `src/store/index.ts` — `makeStore()` factory (used by `StoreProvider` for per-request isolation in Next.js)
- `src/store/rootReducer.ts` — combines feature reducers; wraps each in `redux-persist`'s `persistReducer`
- `src/store/hooks.ts` — typed `useAppDispatch` / `useAppSelector`; always use these, not the raw Redux hooks
- `src/store/persistor.ts` — persistor instance used by `StoreProvider`
- `StoreProvider` (`src/providers/StoreProvider.tsx`) wraps the app and connects redux-persist

### Provider tree

`RootProvider` (rendered in `src/app/layout.tsx`) composes:

1. `StoreProvider` — Redux store + persist gate
2. `CustomThemeProvider` — `next-themes` dark/light mode

### HTTP client

`FetchClient` (`src/lib/utils/http/fetch-client/`) is a typed wrapper around `fetch`:

- Returns `ResultAsync<T>` — a `Promise<Either<ApiException, T>>` — so all call sites must handle both `left` (error) and `right` (success) branches.
- Request interceptor attaches `Authorization: Bearer <token>` when `SAVE_AUTH_TOKENS` is `true` (currently `false` in `src/lib/config/constants.ts`).
- Response interceptor auto-retries once on 401 after attempting a token refresh; on failure it clears the token store and calls `onUnauthorized`.
- Instantiate via `createFetchClient(options)` in `src/services/api/`.

### Either / Result pattern

`src/types/utility/` defines `Either<L, R>`, `Left`, `Right`, and helpers (`left`, `right`, `wrapAsync`). Use `ResultAsync<T>` as the return type for any async operation that can fail.

### Commits

Conventional Commits are enforced (commitlint + commitizen). Run `yarn commit` for the interactive prompt. Header max length is 150 characters.
