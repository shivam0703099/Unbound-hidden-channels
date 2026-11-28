import { startChannelListFeature } from '~/patches/channel-list';
import { startFetcherFeature } from '~/patches/fetcher';
import { startMembersViewFeature } from '~/patches/members-view';
import { startMessagesViewFeature } from '~/patches/messages-view';
import { startNotificationsFeature } from '~/patches/notifications';
import { startPermissionsFeature } from '~/patches/permissions';

const PATCHES: Array<[name: string, startFn: () => void]> = [
  ['permissions', startPermissionsFeature],
  ['notifications', startNotificationsFeature],
  ['fetcher', startFetcherFeature],
  ['channel-list', startChannelListFeature],
  ['messages-view', startMessagesViewFeature],
  ['members-view', startMembersViewFeature],
];

/**
 * Starts Show Hidden Channels.
 * Each patch module runs in isolation so a Discord UI change in one area
 * cannot prevent the remaining patches from loading.
 * No `stop()` is required: Unbound's Addon Scope automatically removes
 * every patch and property assignment when the plugin is disabled.
 */
export function start(): void {
  for (const [name, startPatch] of PATCHES) {
    try {
      startPatch();
    } catch (error) {
      logger.error(`Failed to start patch "${name}"`, error);
    }
  }
}
