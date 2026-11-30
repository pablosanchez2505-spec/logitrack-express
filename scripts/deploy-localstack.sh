#!/usr/bin/env bash
# Publica dist/logitrack/browser en un bucket S3 emulado por LocalStack.
set -euo pipefail
export AWS_ACCESS_KEY_ID=test AWS_SECRET_ACCESS_KEY=test AWS_DEFAULT_REGION=eu-west-1
EP=${AWS_ENDPOINT_URL:-http://localhost:4566}
BUCKET=logitrack-site
aws --endpoint-url "$EP" s3 mb "s3://$BUCKET" || true
aws --endpoint-url "$EP" s3 website "s3://$BUCKET" --index-document index.html --error-document index.html
aws --endpoint-url "$EP" s3 sync dist/logitrack/browser "s3://$BUCKET" --delete
echo "Publicado: $EP/$BUCKET/index.html"
