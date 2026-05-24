#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

REPO_NAME="${REPO_NAME:-tanit-renove}"

echo "→ Vérification GitHub CLI…"
if ! gh auth status &>/dev/null; then
  echo "Connectez-vous à GitHub :"
  gh auth login -h github.com -p https -w
fi

echo "→ Création du dépôt GitHub (public) : $REPO_NAME"
if ! gh repo view "$REPO_NAME" &>/dev/null 2>&1; then
  gh repo create "$REPO_NAME" \
    --public \
    --source=. \
    --remote=origin \
    --description "Prototype site vitrine Tanit Rénové — rénovation & nettoyage (Rouen, Elbeuf)" \
    --push
else
  echo "   Dépôt existant — push sur origin"
  git push -u origin main
fi

REPO_URL="$(gh repo view "$REPO_NAME" --json url -q .url)"
echo "✓ GitHub : $REPO_URL"

echo "→ Déploiement Vercel (production)…"
if ! npx vercel whoami &>/dev/null 2>&1; then
  echo "Connectez-vous à Vercel :"
  npx vercel login
fi

npx vercel link --yes 2>/dev/null || true
DEPLOY_URL="$(npx vercel deploy --prod --yes 2>&1 | tail -1)"
echo "✓ Site public : $DEPLOY_URL"
echo ""
echo "Envoyez ce lien à votre client : $DEPLOY_URL"
