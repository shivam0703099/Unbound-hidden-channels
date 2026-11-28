import { assets, flux, metro } from '@unbound-app/api';

/**
 * Lazy Metro & Flux lookups for Discord internals.
 * Every lookup resolves on first access so Discord's startup is unaffected.
 */
export const PermissionsStore: any = metro.findByProps('getChannelPermissions', 'can');
export const ChannelStore: any = flux.getStore('ChannelStore') ?? metro.findByProps('getChannel', 'getDMFromUserId');
export const ReadStateStore: any = metro.findByProps('hasUnread', 'getMentionCount');
export const ChannelRecordModule: any = metro.findByProps('ChannelRecordBase');
export const MessageFetcher: any = metro.findByProps('fetchMessages', 'sendMessage');
export const ChannelMessagesPayloads: any = metro.findByProps('getOrCreate', 'forEach');
export const ConstantsModule: any = metro.findByProps('Permissions', 'ChannelTypes');
export const ThemeStore: any = metro.findByProps('theme', 'keyboardModeEnabled');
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
