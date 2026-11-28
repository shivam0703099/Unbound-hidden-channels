Displays all hidden channels in servers that you cannot access (without allowing you to read their messages), converted from the legacy Enmity plugin for **Unbound** (Android & iOS).

## Features
- **Hidden channel visibility**: Overrides `VIEW_CHANNEL` permission checks and attaches a scoped `isHidden()` helper via `patcher.assign` (automatically cleaned up when disabled).
- **Unread & mention suppression**: Keeps hidden channels from triggering unread badges, pin indicators, or mention counts.
- **403 fetch prevention**: Intercepts `fetchMessages` on hidden channels to avoid unauthorized REST calls and clear loading states.
- **Lock indicator & notice screen**: Renders a lock badge beside hidden channels and replaces empty message/member views with a localized notice showing the channel topic and last message timestamp (parsed safely with `BigInt`).
- **Declarative settings & i18n**: Configurable toggles in `settings.ts` and localized strings in `i18n/en-US.json`.

## Build & Push to Android
Unbound runs on Android via its early-stage Xposed module (see [marioparaschiv/unbound](https://github.com/marioparaschiv/unbound#installation)).

1. Install dependencies with Bun: `bun install`
2. Build the plugin bundle: `bunx @unbound-app/cli build`
3. Or host automatically via `.github/workflows/deploy.yml` and GitHub Pages.
