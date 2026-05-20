# Template A AI Tool Design

## Goal

Build a reusable Expo React Native template for Vision Pixels AI tools. Each cloned app should become a niche AI product mostly by editing `src/config/app-config.js`, strings, seed content, store copy, and artwork.

## Scope

The template includes Splash, Home, History, Settings, and Premium screens; DeepSeek proxy client integration; Firebase app and Firestore wiring; AppLovin MAX ad manager with session frequency rules; RevenueCat purchase manager; EAS build config; GitHub Actions CI; and an `AGENTS.md` policy file for future cloned apps.

## Architecture

Expo Router owns navigation. Shared code lives under `src/` with focused modules for configuration, constants, AI requests, Firebase, ads, IAP, usage tracking, and history. Template screens consume those modules through small APIs so future app clones do not need monetization or backend edits.

The AppLovin and RevenueCat modules use dynamic imports and no-op fallbacks when native packages are unavailable. This keeps tests, web previews, and early template customization usable while preserving native integration for EAS builds.

## Data Flow

The Home screen collects a prompt, checks daily free-use limits, posts to `APP_CONFIG.AI_PROXY_URL`, stores successful generations in Firestore when available, and mirrors a local history entry for immediate feedback. The History screen lists saved generations. Premium purchases unlock ad-free and unlimited usage checks through RevenueCat entitlements.

## Error Handling

API calls check HTTP status, parse structured errors when possible, and return friendly messages. Ad and purchase managers fail soft: users keep rewards if rewarded ads are unavailable, and purchase errors surface without crashing. Firebase initialization supports placeholder config values so cloned apps can build before credentials are filled.

## Testing

Unit tests cover AI client success/error behavior, ad frequency gating, purchase entitlement mapping, usage limits, and config completeness. Static verification uses TypeScript, Expo export, and npm tests.

