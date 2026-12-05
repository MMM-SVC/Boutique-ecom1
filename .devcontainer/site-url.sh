#!/usr/bin/env bash
# Dans un Codespace, le site n'est pas sur localhost : on renseigne SITE_URL
# avec l'adresse publique du port 3000 (utilisée par le contrôle d'origine et Stripe).
set -euo pipefail

if [ -n "${CODESPACE_NAME:-}" ] && [ -f .env ]; then
  url="https://${CODESPACE_NAME}-3000.${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN:-app.github.dev}"
  if grep -q '^SITE_URL=' .env; then
    sed -i "s|^SITE_URL=.*|SITE_URL=\"${url}\"|" .env
  else
    echo "SITE_URL=\"${url}\"" >> .env
  fi
fi
