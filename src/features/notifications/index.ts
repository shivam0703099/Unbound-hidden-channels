import { patcher } from '@unbound-app/api';
import { settings } from '@unbound-app/settings';
import { isHiddenChannel } from '~/lib/hidden';
import { ChannelStore, ReadStateStore } from '~/lib/modules';

function isChannelIdHidden(channelId: string): boolean {
  const channel = ChannelStore?.getChannel?.(channelId);
  return isHiddenChannel(channel);
}

/**
 * Suppresses unread dots, badges, and mention counts on hidden channels.
 */
export function startNotificationsFeature(): void {
  if (!ReadStateStore) return;

  if (typeof ReadStateStore.hasUnread === 'function') {
    patcher.after(ReadStateStore, 'hasUnread', ({ args, result }) => {
      if (!settings.hideUnreads) return result;
      return Boolean(result) && !isChannelIdHidden(args[0]);
    });
  }

  if (typeof ReadStateStore.hasRelevantUnread === 'function') {
    patcher.after(ReadStateStore, 'hasRelevantUnread', ({ args, result }) => {
      if (!settings.hideUnreads) return result;
      return Boolean(result) && !isHiddenChannel(args[0]);
    });
  }

  if (typeof ReadStateStore.hasNotableUnread === 'function') {
    patcher.after(ReadStateStore, 'hasNotableUnread', ({ args, result }) => {
      if (!settings.hideUnreads) return result;
      return Boolean(result) && !isChannelIdHidden(args[0]);
    });
  }

  if (typeof ReadStateStore.hasUnreadPins === 'function') {
    patcher.after(ReadStateStore, 'hasUnreadPins', ({ args, result }) => {
      if (!settings.hideUnreads) return result;
      const channel = ChannelStore?.getChannel?.(args[0]);
      if (!channel || isHiddenChannel(channel)) {
        return false;
      }
      return result;
    });
  }

  if (typeof ReadStateStore.getMentionCount === 'function') {
    patcher.after(ReadStateStore, 'getMentionCount', ({ args, result }) => {
      if (!settings.hideUnreads) return result;
      return isChannelIdHidden(args[0]) ? 0 : result;
    });
  }
}
