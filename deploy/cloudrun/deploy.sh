#!/usr/bin/env bash
# Build the site and deploy it to Cloud Run as a review deployment.
# Usage: deploy/cloudrun/deploy.sh <service-name> [project] [region]
set -euo pipefail

SERVICE="${1:?usage: deploy.sh <service-name> [project] [region]}"
PROJECT="${2:-eu-project-assistant}"
REGION="${3:-europe-west1}"

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
REVIEW_USER="${REVIEW_USER:-bggpt}"
PW_FILE="$ROOT/deploy/cloudrun/.review-password"

# Password: $REVIEW_PASSWORD, else the saved one, else generate and save (file is git-ignored).
if [[ -z "${REVIEW_PASSWORD:-}" ]]; then
  if [[ -f "$PW_FILE" ]]; then
    REVIEW_PASSWORD="$(cat "$PW_FILE")"
  else
    REVIEW_PASSWORD="$(openssl rand -base64 18 | tr -dc 'A-Za-z0-9' | head -c 16)"
    echo "$REVIEW_PASSWORD" > "$PW_FILE"
    chmod 600 "$PW_FILE"
  fi
fi
STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT

(cd "$ROOT" && npm run build)

cp "$ROOT/deploy/cloudrun/Dockerfile" "$ROOT/deploy/cloudrun/nginx.conf" "$STAGE/"
cp -r "$ROOT/dist" "$STAGE/dist"
printf '%s:%s\n' "$REVIEW_USER" "$(openssl passwd -apr1 "$REVIEW_PASSWORD")" > "$STAGE/htpasswd"

gcloud run deploy "$SERVICE" \
  --source "$STAGE" \
  --project "$PROJECT" \
  --region "$REGION" \
  --allow-unauthenticated \
  --port 8080 \
  --cpu 1 --memory 256Mi \
  --min-instances 0 --max-instances 2 \
  --quiet

echo "Login: user '$REVIEW_USER', password in $PW_FILE (or \$REVIEW_PASSWORD)"
