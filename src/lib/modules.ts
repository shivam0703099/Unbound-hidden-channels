import { assets, flux, metro } from '@unbound-app/api';

/**
 * Eager Flux store lookups for stores we patch directly (avoiding lazy Metro proxies).
 */
export const PermissionsStore: any =
  flux.getStore('PermissionStore') ??
  metro.findByProps('can', 'canBasicChannel', { lazy: false }) ??
  metro.findByProps('getChannelPermissions', 'can', { lazy: false });

export const ChannelStore: any =
  flux.getStore('ChannelStore') ??
  metro.findByProps('getChannel', 'getDMFromUserId', { lazy: false });

export const ReadStateStore: any =
  flux.getStore('ReadStateStore') ??
  metro.findByProps('hasUnread', 'getMentionCount', { lazy: false });

export const ChannelRecordModule: any = metro.findByProps('ChannelRecordBase', {
  lazy: false,
});

export const MessageFetcher: any = metro.findByProps('fetchMessages', 'sendMessage', {
  lazy: false,
});

export const ChannelMessagesPayloads: any = metro.findByProps('getOrCreate', 'forEach', {
  lazy: false,
});

export const PermissionFlags: any =
  metro.findByProps('VIEW_CHANNEL', 'SEND_MESSAGES', { lazy: false }) ??
  metro.findByProps('Permissions', { lazy: false })?.Permissions;

export const ThemeStore: any =
  flux.getStore('ThemeStore') ?? metro.findByProps('theme', 'keyboardModeEnabled');

export const SvgModule: any = metro.findByProps('Svg', 'Path', 'G');

/**
 * Component modules (non-default-unwrapped so `patcher.after(mod, 'default', ...)`
 * works for both plain function components and memo/forwardRef wrappers).
 */
export const BaseChannelItemModule: any = metro.findLazy(
  metro.filters.byName('BaseChannelItem', false),
);
export const MessagesConnectedModule: any = metro.findLazy(
  metro.filters.byName('MessagesConnected', false),
);
export const MainMembersModule: any = metro.findLazy(
  metro.filters.byName('MainMembers', false),
);

/**
 * Resolve a lock icon asset ID across modern and legacy Discord Android builds.
 */
export function getLockAssetId(): number | undefined {
  return (
    assets.getIdByName('nsfw_gate_lock') ??
    assets.getIdByName('LockIcon') ??
    assets.getIdByName('ic_lock_24px')
  );
}
