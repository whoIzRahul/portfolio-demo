#!/usr/bin/env python3
"""
Scaffolds a complete feature module under src/features/<name>/ following
the project's feature-sliced structure.
"""

import sys
import os
from pathlib import Path

def to_camel(name: str) -> str:
    parts = name.replace('-', '_').split('_')
    return parts[0].lower() + ''.join(p.capitalize() for p in parts[1:])

def to_pascal(name: str) -> str:
    return ''.join(p.capitalize() for p in name.replace('-', '_').split('_'))

def scaffold(feature_name: str, project_root: Path):
    pascal = to_pascal(feature_name)
    camel = to_camel(feature_name)
    lower = feature_name.lower().replace('_', '-')

    base = project_root / 'src' / 'features' / lower
    if base.exists():
        print(f"Feature '{lower}' already exists at {base}")
        sys.exit(1)

    files: dict[Path, str] = {}

    # types
    files[base / 'types' / f'{lower}.types.ts'] = f"""\
export interface {pascal}State {{
  // TODO: define {pascal} state shape
}}
"""

    # slice
    files[base / 'store' / f'{lower}.slice.ts'] = f"""\
import {{ createSlice }} from '@reduxjs/toolkit';
import {{ {pascal}State }} from '../types/{lower}.types';

const initialState: {pascal}State = {{
  // TODO: initialise state
}};

export const {camel}Slice = createSlice({{
  name: '{lower}',
  initialState,
  reducers: {{
    // TODO: add reducers
  }},
}});

export const {camel}Reducer = {camel}Slice.reducer;
"""

    # selectors
    files[base / 'store' / f'{lower}.selectors.ts'] = f"""\
import type {{ RootState }} from '@/store/rootReducer';

export const select{pascal}State = (state: RootState) => state.{camel};
"""

    # persist config
    files[base / 'store' / 'persist.ts'] = f"""\
import storage from 'redux-persist/lib/storage';
import type {{ PersistConfig }} from 'redux-persist';
import type {{ {pascal}State }} from '../types/{lower}.types';

export const {camel}PersistConfig: PersistConfig<{pascal}State> = {{
  key: '{lower}',
  storage,
  whitelist: [], // TODO: list keys to persist
}};
"""

    # store index
    files[base / 'store' / 'index.ts'] = f"""\
export {{ {camel}Reducer }} from './{lower}.slice';
export {{ {camel}PersistConfig }} from './persist';
export * from './{lower}.slice';
"""

    # hook
    files[base / 'hooks' / f'use{pascal}.ts'] = f"""\
'use client';
import {{ useAppDispatch, useAppSelector }} from '@/store/hooks';
import {{ select{pascal}State }} from '../store/{lower}.selectors';

export const use{pascal} = () => {{
  const dispatch = useAppDispatch();
  const state = useAppSelector(select{pascal}State);

  return {{
    state,
  }} as const;
}};
"""

    # component
    files[base / 'components' / f'{pascal}.tsx'] = f"""\
'use client';
import {{ use{pascal} }} from '../hooks/use{pascal}';

export const {pascal} = () => {{
  const {{ state }} = use{pascal}();

  return (
    <div>
      {{/* TODO: implement {pascal} UI */}}
    </div>
  );
}};
"""

    # feature index
    files[base / 'index.ts'] = f"""\
export {{ {pascal} }} from './components/{pascal}';
export {{ use{pascal} }} from './hooks/use{pascal}';
export {{ {camel}Reducer, {camel}PersistConfig }} from './store';
"""

    for path, content in files.items():
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content)
        print(f"  created  {path.relative_to(project_root)}")

    print(f"\nDone. Add to src/store/rootReducer.ts:\n")
    print(f"  import {{ {camel}Reducer, {camel}PersistConfig }} from '@/features/{lower}';")
    print(f"  {camel}: persistReducer({camel}PersistConfig, {camel}Reducer),\n")


def main():
    if len(sys.argv) < 2:
        print("Usage: frontend_scaffolder.py <FeatureName>")
        print("Example: frontend_scaffolder.py UserProfile")
        sys.exit(1)

    feature_name = sys.argv[1]
    project_root = Path(__file__).resolve().parents[4]  # .claude/skills/senior-frontend/scripts/ -> project root
    scaffold(feature_name, project_root)


if __name__ == '__main__':
    main()
