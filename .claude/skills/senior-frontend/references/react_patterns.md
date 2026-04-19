# React Patterns

## Feature-Sliced Module Structure

Every domain area lives under `src/features/<name>/` with this layout:

```
features/<name>/
  components/     # React components (UI only, no direct store access)
  hooks/          # Custom hooks — the bridge between components and store
  store/
    <name>.slice.ts       # RTK slice (state + reducers)
    <name>.selectors.ts   # Reselect selectors
    persist.ts            # redux-persist config for this feature
    index.ts              # barrel: re-exports reducer + persist config
  types/
    <name>.types.ts
  index.ts        # public API of the feature
```

Register the reducer in `src/store/rootReducer.ts`:

```typescript
import { persistReducer } from 'redux-persist';
import { myReducer, myPersistConfig } from '@/features/my-feature/store';

export const rootReducer = combineReducers({
  myFeature: persistReducer(myPersistConfig, myReducer),
});
```

## Custom Hook Pattern

Hooks encapsulate all store interaction. Components call the hook, never the store directly.

```typescript
'use client';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { myAction } from '../store';
import { selectMyValue } from '../store/my-feature.selectors';

export const useMyFeature = () => {
  const dispatch = useAppDispatch();
  const value = useAppSelector(selectMyValue);

  return {
    value,
    doSomething: () => dispatch(myAction()),
  } as const;
};
```

Always mark hooks `'use client'` since they call `useAppDispatch` / `useAppSelector`.

## Typed Redux Hooks

Always import from `@/store/hooks`, never from `react-redux` directly:

```typescript
import { useAppDispatch, useAppSelector } from '@/store/hooks';
```

## Either / Result Pattern

All async operations that can fail return `ResultAsync<T>`:

```typescript
import { ResultAsync, left, right } from '@/types';
import { ApiException } from '@/lib/errors';

async function fetchUser(id: string): ResultAsync<User> {
  try {
    const data = await someCall(id);
    return right(data);
  } catch (err) {
    return left(ApiException.convertAny(err));
  }
}

// At the call site, always handle both branches:
const result = await fetchUser('123');
if (result.isLeft()) {
  // result.value is ApiException
} else {
  // result.value is User
}
```

Use `wrapAsync` from `@/types` to wrap a plain promise:

```typescript
import { wrapAsync } from '@/types';
const result = await wrapAsync(fetch('/api/users'));
```

## Barrel Exports

Every directory layer has an `index.ts`. Import from the barrel, not deep paths:

```typescript
// Good
import { useCounter } from '@/features/counter';

// Avoid
import { useCounter } from '@/features/counter/hooks/useCounter';
```

## Client vs Server Components

- Components in `src/features/` that use hooks or dispatch must have `'use client'` at the top.
- `src/app/` page and layout files are Server Components by default — keep them free of client-side state.
- `RootProvider` (`src/providers/RootProvider.tsx`) is already `'use client'` and wraps the entire app.

## Anti-Patterns

- Don't call `useDispatch`/`useSelector` from `react-redux` — always use typed wrappers from `@/store/hooks`.
- Don't access the Redux store outside of hooks or thunks.
- Don't put business logic in components — move it to hooks.
- Don't throw from async service functions — return `left(error)` instead.
