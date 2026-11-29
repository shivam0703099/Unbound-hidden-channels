# Show Hidden Channels

An [Unbound](https://unbound.rip) plugin that shows channels you can't access, without letting you read them.

## Develop

```
bun install
bun run build      # writes dist/ and regenerates src/unbound-settings.d.ts and src/unbound-i18n.d.ts
bun run check      # build checks, lint and types
bun run dev        # rebuild and reload on save (needs the debugger bridge and a connected phone)
bun run push       # build, install and start the plugin on the phone
```

Commit the two generated `src/unbound-*.d.ts` files after the first build.

## Modules to verify on a device

The plugin finds these Discord modules by name or exports. A Discord update can rename them; a missing one logs a single warning and skips its feature.

| Feature | Lookup |
| --- | --- |
| Permissions | `findByProps('can', 'getChannelPermissions')`, `findByProps('ChannelRecordBase')` |
| Unread suppression | `findByProps('hasUnread', 'getMentionCount')` |
| Fetch guard | `findByProps('fetchMessages', 'sendMessage')`, `findByProps('getOrCreate', 'forEach')` |
| Lock badge | `findByName('BaseChannelItem')` |
| Hidden channel notice | `findByName('MessagesConnected')` |
| Member list lock | `findByName('MainMembers')` |

Check one with `bunx @unbound-app/cli debug modules BaseChannelItem`.
