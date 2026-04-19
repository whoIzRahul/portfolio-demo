# Frontend Best Practices

## Path Aliases

`@/` is configured in `tsconfig.json` and maps to `src/`. Always use it for cross-directory imports:

```typescript
import { useCounter } from '@/features/counter';
import { FetchClient } from '@/lib/utils/http';
import { AppState } from '@/store';
```

## Barrel Exports

Every directory has an `index.ts` that re-exports its public surface. When adding a new file to a directory, add its export to the local `index.ts`.

## HTTP / FetchClient

Instantiate the client in `src/services/api/` and export a singleton. Pass a `tokenStore` (from `src/lib/utils/http/token-store.ts`) and an `onUnauthorized` callback.

```typescript
import { createFetchClient } from '@/lib/utils/http';
import { tokenStore } from '@/lib/utils/http/token-store';

export const apiClient = createFetchClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  tokenStore,
  onUnauthorized: () => {
    /* redirect to login */
  },
});
```

All methods return `ResultAsync<T>`. Always destructure `left`/`right` at the call site — never `.unwrap()` or ignore errors.

## Auth Tokens

`SAVE_AUTH_TOKENS` in `src/lib/config/constants.ts` is currently `false`. When you enable auth:

1. Set `SAVE_AUTH_TOKENS = true`.
2. Implement `tokenStore.getAccessToken()` / `tokenStore.setTokens()` / `tokenStore.clear()` using `react-secure-storage` (already installed).
3. The `FetchClient` interceptors will automatically attach `Authorization: Bearer <token>` and handle 401 refresh.

## Theming

`CustomThemeProvider` wraps `ThemeProvider` from `next-themes`. Use `useTheme()` from `next-themes` in client components to read or toggle the theme. Tailwind CSS v4 dark mode classes work automatically.

## State Persistence

Each feature controls its own `redux-persist` config in `store/persist.ts`. Only persist what is truly needed — avoid persisting derived or easily-refetchable data.

## Commit Flow

1. Stage changes.
2. Run `yarn validate` (lint + type-check + build) — fix any failures.
3. Run `yarn commit` for the Commitizen prompt (conventional commits enforced by commitlint).

Commit types: `feat`, `fix`, `refactor`, `chore`, `docs`, `style`, `perf`, `test`.

## Error Handling

- Use `ApiException` (`src/lib/errors/api-exception.ts`) as the standard error type for API failures.
- Use `catchError` (`src/lib/errors/catch-error.ts`) to convert unknown throws to `ApiException`.
- Never `console.error` raw unknown values — always convert first.

## Naming Conventions

| Thing      | Convention                                            |
| ---------- | ----------------------------------------------------- |
| Components | PascalCase (`MyComponent.tsx`)                        |
| Hooks      | camelCase, `use` prefix (`useMyFeature.ts`)           |
| Slices     | `<name>.slice.ts`                                     |
| Selectors  | `<name>.selectors.ts`, prefix with `select`           |
| Types      | `<name>.types.ts`, PascalCase type names              |
| Enums      | PascalCase file + enum name, `SCREAMING_SNAKE` values |
