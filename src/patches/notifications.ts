import { metro, patcher } from '@unbound-app/api';
import { settings } from '@unbound-app/settings';

import { isHiddenChannel } from '~/lib/hidden';
import { ChannelStore } from '~/lib/modules';

const BOOLEAN_METHODS = ['hasUnread', 'hasRelevantUnread', 'hasNotableUnread', 'hasUnreadPins'];

/** Read state methods take a channel id, or for `hasRelevantUnread` a channel record. */
function isHiddenTarget(target: unknown): boolean {
	const channel = typeof target === 'string' ? ChannelStore.getChannel(target) : target;

	return isHiddenChannel(channel);
}

/**
 * @description Hides unread dots, pin badges and mention counts on hidden channels.
 * Patches `hasUnread`, `hasRelevantUnread`, `hasNotableUnread`, `hasUnreadPins` and `getMentionCount`
 * on Discord's read state store.
 */
export function patchNotifications(): void {
	const ReadStateStore = metro.findByProps('hasUnread', 'getMentionCount');

	if (!ReadStateStore) {
		logger.warn('Unread suppression skipped: Discord moved ReadStateStore.');

		return;
	}

	for (const method of BOOLEAN_METHODS) {
		if (typeof ReadStateStore[method] !== 'function') continue;

		patcher.after(ReadStateStore, method, ({ args, result }) => {
			if (!settings.hideUnreads || !result) return;

			return !isHiddenTarget(args[0]);
		});
	}

	if (typeof ReadStateStore.getMentionCount !== 'function') return;

	patcher.after(ReadStateStore, 'getMentionCount', ({ args, result }) => {
		if (!settings.hideUnreads || !result) return;

		return isHiddenTarget(args[0]) ? 0 : result;
	});
}
