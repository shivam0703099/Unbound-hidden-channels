import { toasts } from '@unbound-app/api';
import { startChannelListFeature } from '~/patches/channel-list';
import { startFetcherFeature } from '~/patches/fetcher';
import { startMembersViewFeature } from '~/patches/members-view';
import { startMessagesViewFeature } from '~/patches/messages-view';
import { startNotificationsFeature } from '~/patches/notifications';
import {
  getHiddenChannelStats,
  startPermissionsFeature,
} from '~/patches/permissions';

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
 */
export function start(): void {
  let failed = 0;
  for (const [name, startPatch] of PATCHES) {
    try {
      startPatch();
    } catch (error) {
      failed++;
      logger.error(`Failed to start patch "${name}"`, error);
    }
  }

  const stats = getHiddenChannelStats();
  const status = !stats.patched
    ? 'no PermissionStore'
    : failed > 0
      ? `active (${failed} patch errors)`
      : 'active';

  toasts.info('SHC_DIAGNOSTIC', {
    status,
    hidden: String(stats.hidden),
    total: String(stats.total),
  });
}
