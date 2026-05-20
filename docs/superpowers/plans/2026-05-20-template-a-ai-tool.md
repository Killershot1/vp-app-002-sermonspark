# Template A AI Tool Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the reusable Vision Pixels Template A AI Tool Expo application.

**Architecture:** Expo Router provides screens and navigation. `src/` modules isolate configuration, AI networking, Firebase, ads, IAP, usage limits, and history so cloned apps customize safely.

**Tech Stack:** Expo React Native, TypeScript, Expo Router, Firebase JS SDK, `react-native-applovin-max`, `react-native-purchases`, Vitest, EAS.

---

### Task 1: Scaffold and Baseline

**Files:**
- Create: Expo app scaffold in `C:/Users/La_Kumcha/projects/templates/template-A-ai-tool`
- Create: `MASTER_INDEX.md`
- Create: `AGENTS.md`
- Create: `.github/workflows/build.yml`
- Create: `eas.json`

- [x] Create project folders and install global Expo/EAS/Firebase tooling.
- [x] Generate the Expo TypeScript scaffold.
- [x] Add Vision Pixels app policy files and CI/EAS config.
- [x] Run `npm install` and confirm lockfile creation.

### Task 2: Test-First Core Modules

**Files:**
- Create: `src/services/ai-client.ts`
- Create: `src/ads/AdManager.ts`
- Create: `src/iap/PurchaseManager.ts`
- Create: `src/services/usage.ts`
- Create: `src/services/history-store.ts`
- Create: tests under `src/**/*.test.ts`

- [x] Write failing tests for AI proxy success and HTTP failure.
- [x] Implement `generateAiResponse` with `fetch`, response checks, and `AbortController` support.
- [x] Write failing tests for interstitial frequency and rewarded fallback behavior.
- [x] Implement AppLovin manager with dynamic native import and injectable clock.
- [x] Write failing tests for premium entitlement mapping.
- [x] Implement RevenueCat manager with dynamic native import.
- [x] Write failing tests for free-use limit behavior.
- [x] Implement usage tracker.

### Task 3: App Screens

**Files:**
- Create: `app/_layout.tsx`
- Create: `app/index.tsx`
- Create: `app/home.tsx`
- Create: `app/history.tsx`
- Create: `app/settings.tsx`
- Create: `app/premium.tsx`
- Create: shared UI files under `src/components/`

- [x] Build Splash route with timed redirect.
- [x] Build Home with input, generation, loading, error, output, and rewarded-extra-use flow.
- [x] Build History list with empty, loading, and error states.
- [x] Build Settings with app metadata and privacy/support links.
- [x] Build Premium with purchases, restore, and ad-free state.

### Task 4: Native Integrations and Clone Surface

**Files:**
- Create: `src/config/app-config.js`
- Create: `src/constants/strings.ts`
- Create: `src/services/firebase.ts`
- Create: `scripts/seed-content.js`
- Create: `store-assets/listing.md`
- Modify: `app.json`

- [x] Add the single app customization config.
- [x] Add Firebase initialization that tolerates placeholder values.
- [x] Add seed content script for cloned AI apps.
- [x] Add starter Play Store listing copy.
- [x] Configure app metadata and bundle IDs.

### Task 5: Verification

**Commands:**
- `npm test -- --run`
- `npm run typecheck`
- `npx expo export --platform web`

- [x] Run tests and fix failures.
- [x] Run TypeScript verification and fix failures.
- [x] Run Expo export and fix failures.
- [x] Update `MASTER_INDEX.md` with template status.
