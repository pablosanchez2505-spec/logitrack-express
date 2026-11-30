# LogiTrack Express (Ionic 9 + Angular 22)

```
npm ci
npm start                      # http://localhost:4200
npm run build                  # dist/logitrack/browser
docker compose up -d --build   # app en :8080 y LocalStack en :4566
AWS_ENDPOINT_URL=http://localhost:4566 ./scripts/deploy-localstack.sh
npx vercel --prod              # despliegue en Vercel
```
