## 2.0.3

- Fixed the manifest entry: `main` is now `index.tsx`, not `index.js`.
- Fixed the plugin crashing when it loaded: React was read from `metro.common`, which doesn't hold it.
- Fixed every translated string: they were read through Unbound's own `i18n`, not the plugin's `@unbound-app/i18n`.
- Fixed the channel list, message view and member list patches never applying: `metro.findLazy` returns a promise, and `byName` takes one argument.
- Fixed `hasRelevantUnread` and `hasUnreadPins` mixing up channel ids and channel records.
- Component patches now use `patcher.react` and read `props`.
- Hidden channel checks no longer rely on `can.__original`; the permissions patch is bypassed while a check runs.
- Removed the patch on `View.render`, which ran on every view in the app. The header lock badge is gone with it.
- Added `rollup.config.mjs`, the `types` entry in `tsconfig.json`, `"type": "module"` and a `build` script.
- Replaced the deploy workflow that scaffolded a workspace with one that builds this repository directly.

## 2.0.2

- Converted from the Enmity plugin.
