#!/usr/bin/env bash
# Baut die Seite und veröffentlicht sie: Branch `deploy` bekommt genau einen Commit
# (site/ = fertige Seite, server/ = Momente-Dienst). Der Cluster holt ihn innert ~30 s.
# Weil `deploy` jedes Mal ersetzt wird, wächst das Repo durch Bilder nicht an.
set -euo pipefail
cd "$(dirname "$0")/.."

if [[ -n "$(git status --porcelain)" ]]; then
  echo "Es gibt nicht committete Änderungen – zuerst committen." >&2
  exit 1
fi

npm run build

REV=$(git rev-parse --short HEAD)
REMOTE=$(git remote get-url origin)
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$TMP/site" "$TMP/server"
cp -a dist/. "$TMP/site/"
cp -a server/momente.py "$TMP/server/"

git -C "$TMP" init -q -b deploy
git -C "$TMP" add -A
git -C "$TMP" -c user.name="$(git config user.name)" -c user.email="$(git config user.email)" \
  commit -q -m "Release ${REV} ($(date '+%Y-%m-%d %H:%M'))"
git -C "$TMP" push -q --force "$REMOTE" deploy:deploy
echo "Veröffentlicht: ${REV} -> deploy"
