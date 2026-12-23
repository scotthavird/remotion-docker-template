#!/usr/bin/env bash
# Re-vendors the upstream remotion-dev/skills `skills/remotion-best-practices/`
# subtree (a router that embeds all other Remotion skills) into .claude/skills/remotion/. Records the upstream commit SHA in
# .claude/skills/remotion/SOURCE.md.
#
# Usage: ./scripts/sync-remotion-skills.sh
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$REPO_ROOT/.claude/skills/remotion"

TMPDIR="$(mktemp -d)"
trap 'rm -rf "$TMPDIR"' EXIT

echo "Cloning remotion-dev/skills..."
git clone --depth=1 --quiet https://github.com/remotion-dev/skills.git "$TMPDIR/skills"

SHA="$(cd "$TMPDIR/skills" && git rev-parse --short HEAD)"
DATE="$(date -u +%Y-%m-%d)"

SRC="$TMPDIR/skills/skills/remotion-best-practices"
if [ ! -f "$SRC/SKILL.md" ]; then
  echo "skills/remotion-best-practices/SKILL.md not found upstream @ $SHA; the repo layout changed. Nothing was replaced." >&2
  exit 1
fi

echo "Replacing $DEST with upstream skills/remotion-best-practices @ $SHA..."
rm -rf "$DEST"
mkdir -p "$REPO_ROOT/.claude/skills"
cp -R "$SRC" "$DEST"

printf "Vendored from remotion-dev/skills @ %s (synced %s)\n" "$SHA" "$DATE" > "$DEST/SOURCE.md"

echo "Synced skills @ $SHA"
