import { startChannelListFeature } from '~/features/channel-list';
import { startFetcherFeature } from '~/features/fetcher';
import { startMembersViewFeature } from '~/features/members-view';
import { startMessagesViewFeature } from '~/features/messages-view';
import { startNotificationsFeature } from '~/features/notifications';
import { startPermissionsFeature } from '~/features/permissions';

const FEATURES: Array<[name: string, startFn: () => void]> = [
  ['permissions', startPermissionsFeature],
  ['notifications', startNotificationsFeature],
  ['fetcher', startFetcherFeature],
  ['channel-list', startChannelListFeature],
  ['messages-view', startMessagesViewFeature],
  ['members-view', startMembersViewFeature],
];

/**
 * Starts ShowHiddenChannels.
 * Each feature runs in isolation so a Discord UI change in one area
 * cannot prevent the remaining features from loading.
 * No `stop()` is required: Unbound's Addon Scope automatically removes
 * every patch and property assignment when the plugin is disabled.
 */
export function start(): void {
  for (const [name, startFeature] of FEATURES) {
    try {
      startFeature();
    } catch (error) {
      logger.error(`Failed to start feature "${name}"`, error);
    }
  }
}
