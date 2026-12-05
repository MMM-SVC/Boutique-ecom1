#!/usr/bin/env bash
# Préparation automatique du Codespace : dépendances, configuration, base locale.
set -euo pipefail

npm install

if [ ! -f .env ]; then
  cp .env.example .env
fi
bash .devcontainer/site-url.sh

npx prisma migrate deploy

echo ""
echo "✅ Projet prêt. Lance le site avec : npm run dev"
