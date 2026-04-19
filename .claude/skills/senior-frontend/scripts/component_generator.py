#!/usr/bin/env python3
"""
Generates a React component inside an existing feature's components/ directory.
Also generates a matching hook in hooks/ if it doesn't already exist.

Usage: component_generator.py <FeatureName> <ComponentName>
Example: component_generator.py counter CounterDisplay
"""

import sys
from pathlib import Path


def to_pascal(name: str) -> str:
    return ''.join(p.capitalize() for p in name.replace('-', '_').split('_'))

def to_camel(name: str) -> str:
    parts = name.replace('-', '_').split('_')
    return parts[0].lower() + ''.join(p.capitalize() for p in parts[1:])

def to_kebab(name: str) -> str:
    return name.lower().replace('_', '-')


def generate(feature_name: str, component_name: str, project_root: Path):
    feature_kebab = to_kebab(feature_name)
    feature_pascal = to_pascal(feature_name)
    component_pascal = to_pascal(component_name)
    hook_name = f'use{component_pascal}'
    hook_file = f'use{component_pascal}.ts'

    feature_dir = project_root / 'src' / 'features' / feature_kebab
    if not feature_dir.exists():
        print(f"Feature '{feature_kebab}' not found at {feature_dir}")
        print("Run frontend_scaffolder.py first to create the feature.")
        sys.exit(1)

    # Component
    component_path = feature_dir / 'components' / f'{component_pascal}.tsx'
    if component_path.exists():
        print(f"Component already exists: {component_path.relative_to(project_root)}")
    else:
        component_path.parent.mkdir(parents=True, exist_ok=True)
        component_path.write_text(f"""\
'use client';
import {{ {hook_name} }} from '../hooks/{hook_file.replace('.ts', '')}';

export const {component_pascal} = () => {{
  const {{ }} = {hook_name}();

  return (
    <div>
      {{/* TODO: implement {component_pascal} UI */}}
    </div>
  );
}};
""")
        print(f"  created  {component_path.relative_to(project_root)}")

    # Hook (only if it doesn't exist yet)
    hook_path = feature_dir / 'hooks' / hook_file
    if hook_path.exists():
        print(f"  exists   {hook_path.relative_to(project_root)}  (skipped)")
    else:
        hook_path.parent.mkdir(parents=True, exist_ok=True)
        hook_path.write_text(f"""\
'use client';
import {{ useAppDispatch, useAppSelector }} from '@/store/hooks';

export const {hook_name} = () => {{
  const dispatch = useAppDispatch();

  return {{
  }} as const;
}};
""")
        print(f"  created  {hook_path.relative_to(project_root)}")

    # Update feature index.ts if component is not already exported
    index_path = feature_dir / 'index.ts'
    export_line = f"export {{ {component_pascal} }} from './components/{component_pascal}';"
    hook_export_line = f"export {{ {hook_name} }} from './hooks/{hook_file.replace('.ts', '')}';"

    if index_path.exists():
        content = index_path.read_text()
        additions = []
        if export_line not in content:
            additions.append(export_line)
        if hook_export_line not in content:
            additions.append(hook_export_line)
        if additions:
            index_path.write_text(content.rstrip('\n') + '\n' + '\n'.join(additions) + '\n')
            print(f"  updated  {index_path.relative_to(project_root)}")

    print("\nDone.")


def main():
    if len(sys.argv) < 3:
        print("Usage: component_generator.py <FeatureName> <ComponentName>")
        print("Example: component_generator.py counter CounterDisplay")
        sys.exit(1)

    feature_name = sys.argv[1]
    component_name = sys.argv[2]
    project_root = Path(__file__).resolve().parents[4]
    generate(feature_name, component_name, project_root)


if __name__ == '__main__':
    main()
