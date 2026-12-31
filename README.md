# FreeVisualTimer

Static Next.js visual countdown and routine builder for freevisualtimer.com. Use Node 22 and npm ci, then npm run dev for development.

## Verification

Run npm run lint, npm test, npm run build, npm run verify:export and npm run smoke in that order. The smoke test launches headless Google Chrome on macOS against a temporary loopback server. Set CHROME to override the executable and PREVIEWS to choose the screenshot directory.

## Cloudflare Pages

Build with npm run build and serve out/. No runtime server or API keys are required. The public environment variables in .env.example are optional build-time settings. Supply both AdSense IDs and replace the comment in public/ads.txt with the publisher record before enabling ads. Confirm the contact inbox and review consent requirements for your audience before enabling third-party services.

## Operation

Space starts or pauses, R resets the current step and F toggles fullscreen. Keep the tab visible and device awake for timely alerts. Shared URLs include task labels in plaintext. Saved routines and preferences belong to the current browser profile.
