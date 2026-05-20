# SermonSpark AI

App 002 in the Vision Pixels App Empire. SermonSpark AI helps pastors and Bible teachers prepare sermon outlines, illustrations, commentary, and calls to action.

## Commands

```powershell
npm install
npm test -- --run
npm run typecheck
npx expo start
npx eas-cli@latest build --platform android --profile production
```

## DNS

For the custom Vercel domain, add this DNS record at the active DNS provider:

```text
A sermonspark.visionpixels.autos 76.76.21.21
```

## App Surface

SermonSpark custom content lives in `src/config/app-config.js`, `src/constants/strings.ts`, `scripts/seed-content.js`, `public/logo.svg`, and `store-assets/listing.md`.
