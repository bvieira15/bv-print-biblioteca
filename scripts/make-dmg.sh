#!/bin/bash
# BV Print Biblioteca: gera o DMG instalável a partir do .app universal,
# usando só o hdiutil do macOS (sem Homebrew/gettext/dmgbuild).
# Rode depois de: npm run build:mac
set -euo pipefail
cd "$(dirname "$0")/.."

APP="dist/mac-universal/BV Print Biblioteca.app"
VERSION="$(node -p "require('./package.json').version")"
DMG="dist/BV-Print-Biblioteca-${VERSION}-universal.dmg"
STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT

if [ ! -d "$APP" ]; then
  echo "App não encontrado em $APP — rode antes: npm run build:mac"
  exit 1
fi

cp -R "$APP" "$STAGE/"
ln -s /Applications "$STAGE/Aplicativos"
hdiutil create -volname "BV Print Biblioteca" -srcfolder "$STAGE" \
  -ov -format UDZO "$DMG"
echo "DMG criado: $DMG"
