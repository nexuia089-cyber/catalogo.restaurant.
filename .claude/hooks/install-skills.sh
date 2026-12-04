#!/bin/bash
# Installs third-party design skills into ~/.claude/skills at session start.
# Pinned to exact commits so upstream changes can't alter what gets installed.
set -u
DEST="$HOME/.claude/skills"
[ -d "$DEST/impeccable" ] && [ -d "$DEST/emil-design-eng" ] && [ -d "$DEST/taste-skill" ] && exit 0
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
mkdir -p "$DEST"
fetch() { # url sha dir
  git init -q "$TMP/$3" && git -C "$TMP/$3" fetch -q --depth 1 "$1" "$2" && git -C "$TMP/$3" checkout -q FETCH_HEAD
}
if fetch https://github.com/pbakaus/impeccable.git 160d91b474822861cdc0613f3d5d65738c2d97ac imp; then
  cp -r "$TMP/imp/.claude/skills/impeccable" "$DEST/"
fi
if fetch https://github.com/emilkowalski/skills.git f2a50de0df80919bea4a498af1c7d2b38bce5ebf emil; then
  for d in "$TMP"/emil/skills/*/; do cp -r "$d" "$DEST/$(basename "$d")"; done
  cp "$TMP"/emil/*cheatsheet.md "$DEST/" 2>/dev/null
fi
if fetch https://github.com/Leonxlnx/taste-skill.git 952435f63acece7d2fcb4b4d3c1786c1c43603e0 taste; then
  cp -r "$TMP/taste/skills/taste-skill" "$DEST/"
fi
exit 0
