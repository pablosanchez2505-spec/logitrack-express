#!/usr/bin/env bash
# Publica dist/logitrack/browser en un bucket S3 emulado por LocalStack.
set -euo pipefail
export AWS_ACCESS_KEY_ID=test AWS_SECRET_ACCESS_KEY=test AWS_DEFAULT_REGION=eu-west-1
EP=${AWS_ENDPOINT_URL:-http://localhost:4566}
BUCKET=logitrack-site

# Crea el bucket solo si todavía no existe
aws --endpoint-url "$EP" s3api head-bucket --bucket "$BUCKET" 2>/dev/null \
  || aws --endpoint-url "$EP" s3 mb "s3://$BUCKET"
aws --endpoint-url "$EP" s3 website "s3://$BUCKET" \
  --index-document index.html --error-document index.html

# En S3 la app vive bajo /<bucket>/, así que se publica una copia con el base href ajustado
TMP=$(mktemp -d)
cp -r dist/logitrack/browser/. "$TMP"
sed -i "s|<base href=\"/\">|<base href=\"/$BUCKET/\">|" "$TMP/index.html"
aws --endpoint-url "$EP" s3 sync "$TMP" "s3://$BUCKET" --delete
rm -rf "$TMP"
echo "Publicado: $EP/$BUCKET/index.html"
