# AGENTS.md - Vision Pixels App Empire

## PROJECT IDENTITY
- Company: Vision Pixels
- Operator: Phillip (Harare, Zimbabwe)
- Support: support@visionpixels.co.zw
- App Type: Template A - AI Tool / App 002 SermonSpark AI
- Config File: src/config/app-config.js

## WHAT YOU CAN CHANGE
- app-config.js (app name, colors, copy, API keys)
- All screen text and copy in /src/constants/strings.ts
- Firebase seed content in /scripts/seed-content.js
- Play Store listing copy in /store-assets/listing.md
- App icon description in app.json
- README.md

## WHAT YOU MUST NEVER CHANGE
- /src/ads/AdManager.ts (ad integration - already configured)
- /src/iap/PurchaseManager.ts (IAP integration - already configured)
- /src/services/firebase.ts (database connection)
- package.json dependencies (no new packages without approval)
- GitHub Actions workflows in /.github/
- Any file containing API keys or secrets

## AD PLACEMENT RULES
- NEVER show interstitial on first session open
- NEVER show interstitial more than once every 3 minutes
- NEVER interrupt user mid-task or while typing
- NEVER auto-play video with sound
- ALWAYS preload ads before the breakpoint
- Banner: bottom of screen only, hidden during keyboard input
- Rewarded: user-initiated only - always deliver reward even if ad fails
- Premium users: NO ADS - check isPremium() before every ad call

## CODE STANDARDS
- React Native functional components only
- Always handle loading and error states
- All text supports RTL layout
- No hardcoded strings - use /src/constants/strings.ts
- Test every screen renders before committing

## COMMIT FORMAT
- feat: [what was added]
- fix: [what was fixed]
- chore: [config or content update]

## WHEN UNSURE
- Do not guess on monetisation code - flag for Phillip
- Do not add new dependencies without listing them
- Do not change screens containing ad units without instruction
