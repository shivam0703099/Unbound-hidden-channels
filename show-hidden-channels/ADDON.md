# ShowHiddenChannels (Unbound Plugin)

Displays all hidden channels in servers that you cannot access (without allowing you to read their messages), converted from the legacy Enmity plugin for **Unbound** (Android & iOS).

## Features
- **Hidden channel visibility**: Overrides `VIEW_CHANNEL` permission checks and attaches a scoped `isHidden()` helper via `patcher.assign` (automatically cleaned up when disabled).
- **Unread & mention suppression**: Keeps hidden channels from triggering unread badges, pin indicators, or mention counts.
- **403 fetch prevention**: Intercepts `fetchMessages` on hidden channels to avoid unauthorized REST calls and clear loading states.
- **Lock indicator & notice screen**: Renders a lock badge beside hidden channels and replaces empty message/member views with a localized notice showing the channel topic and last message timestamp (parsed safely with `BigInt`).
- **Declarative settings & i18n**: Configurable toggles in `settings.ts` and localized strings in `i18n/en-US.json`.

## Build & Push to Android
> **Android Note:** Unbound runs on Android via its early-stage Xposed module (see [marioparaschiv/unbound](https://github.com/marioparaschiv/unbound#installation)).

1. Install dependencies with Bun:
   ```bash
   bun install
   ```
2. Start the Unbound debugger bridge:
   ```bash
   bunx @unbound-app/debugger
   ```
3. In Discord on Android, open **Unbound Settings → General → Developer Mode**, then **Developer → Enable Debugger**, enter the printed bridge address, and restart Discord.
4. Build and push the plugin:
   ```bash
   bunx @unbound-app/cli debug push show-hidden-channels
   ```
   Or rebuild and hot-reload on every save:
   ```bash
   bun run dev
   ```
