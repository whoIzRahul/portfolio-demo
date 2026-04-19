# Next.js Optimization Guide

## App Router Structure

Pages and layouts live in `src/app/`. The root layout (`src/app/layout.tsx`) wraps everything in `RootProvider`.

```
src/app/
  layout.tsx        # Root layout — adds RootProvider, sets metadata
  page.tsx          # Home route (/)
  global-error.tsx  # Catches unhandled errors at the root level
  not-found.tsx     # 404 page
  robots.ts         # Dynamic robots.txt
  sitemap.ts        # Dynamic sitemap
```

## React Compiler

The React Compiler is enabled (`reactCompiler: true` in `next.config.ts`). Do **not** add manual `useMemo`, `useCallback`, or `React.memo` — the compiler handles memoization automatically. Adding them is redundant and adds noise.

## Rendering Decisions

| Scenario                           | Use                                            |
| ---------------------------------- | ---------------------------------------------- |
| Needs Redux / hooks / browser APIs | `'use client'` component                       |
| Static content, SEO metadata       | Server Component (default)                     |
| Data fetching with caching         | Server Component + `fetch` with `cache` option |
| Shared layout, navigation          | Server Component unless interactive            |

The `FetchClient` defaults to `cache: 'no-store'`. For server-side data fetching that can be cached, pass `cache: 'force-cache'` or `next: { revalidate: N }` via `defaultOptions`.

## Production Build

In production (`NODE_ENV=production`), `next.config.ts` sets `output: 'standalone'` — the build is self-contained and can be deployed as a Docker image without `node_modules`.

## Security Headers

Security headers (HSTS, X-Frame-Options, X-Content-Type-Options, etc.) are applied globally in `next.config.ts`. Do not add them manually in middleware or API routes — they are already set.

## SEO

- `src/lib/config/seo.ts` — centralised SEO defaults (title, description, OG tags). Import from here for page metadata.
- `src/app/robots.ts` and `src/app/sitemap.ts` are dynamic — update them as new routes are added.

## Path Alias

`@/` maps to `src/`. Always use this alias; never use relative `../../` paths that cross feature boundaries.

## Performance Checklist

- Prefer Server Components for non-interactive UI to reduce client bundle size.
- Use `next/image` for all `<img>` tags to get automatic optimization and lazy loading.
- Use `next/link` for all internal navigation (prefetching).
- Avoid importing large libraries in `'use client'` components — they inflate the client bundle.
- Run `yarn build` and check the route/chunk output for unexpectedly large pages.
