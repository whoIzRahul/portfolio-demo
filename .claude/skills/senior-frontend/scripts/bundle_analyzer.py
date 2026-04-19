#!/usr/bin/env python3
"""
Analyzes the Next.js .next/analyze or .next/server/chunks build output for chunk sizes.
Run `yarn build` first, then run this script.

Usage: bundle_analyzer.py [--threshold KB]
"""

import sys
import os
import json
import argparse
from pathlib import Path


def human(size_bytes: int) -> str:
    if size_bytes < 1024:
        return f"{size_bytes} B"
    kb = size_bytes / 1024
    if kb < 1024:
        return f"{kb:.1f} KB"
    return f"{kb / 1024:.2f} MB"


def analyze_chunks(next_dir: Path, threshold_kb: float) -> None:
    threshold_bytes = threshold_kb * 1024
    chunks: list[tuple[int, Path]] = []

    for pattern in ['**/*.js', '**/*.css']:
        for f in next_dir.glob(pattern):
            if f.is_file():
                chunks.append((f.stat().st_size, f))

    if not chunks:
        print("No build artifacts found. Run `yarn build` first.")
        sys.exit(1)

    chunks.sort(reverse=True)

    print(f"\n{'Size':>10}  File")
    print("-" * 70)

    large: list[tuple[int, Path]] = []
    for size, path in chunks:
        rel = path.relative_to(next_dir.parent)
        marker = "  ⚠" if size >= threshold_bytes else ""
        print(f"{human(size):>10}  {rel}{marker}")
        if size >= threshold_bytes:
            large.append((size, path))

    total = sum(s for s, _ in chunks)
    print("-" * 70)
    print(f"{human(total):>10}  TOTAL ({len(chunks)} files)\n")

    if large:
        print(f"⚠  {len(large)} file(s) exceed {threshold_kb} KB threshold:")
        for size, path in large:
            print(f"   {human(size):>10}  {path.relative_to(next_dir.parent)}")
        print()

    # Parse build-manifest if present for first-load JS info
    manifest_path = next_dir / 'build-manifest.json'
    if manifest_path.exists():
        try:
            manifest = json.loads(manifest_path.read_text())
            pages = manifest.get('pages', {})
            print("First-load JS per page (from build-manifest):")
            for page, assets in sorted(pages.items()):
                js_assets = [a for a in assets if a.endswith('.js')]
                page_size = sum(
                    (next_dir / a.lstrip('/')).stat().st_size
                    for a in js_assets
                    if (next_dir / a.lstrip('/')).exists()
                )
                print(f"  {human(page_size):>10}  {page}")
        except Exception:
            pass


def main():
    parser = argparse.ArgumentParser(description="Analyze Next.js build output")
    parser.add_argument(
        '--threshold', type=float, default=100,
        help='Warn for files larger than this many KB (default: 100)',
    )
    args = parser.parse_args()

    project_root = Path(__file__).resolve().parents[4]
    next_dir = project_root / '.next'

    if not next_dir.exists():
        print(f".next directory not found at {next_dir}")
        print("Run `yarn build` first.")
        sys.exit(1)

    print(f"Analyzing build output in {next_dir}")
    analyze_chunks(next_dir, args.threshold)


if __name__ == '__main__':
    main()
