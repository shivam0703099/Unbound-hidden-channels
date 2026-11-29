import { metro, patcher } from '@unbound-app/api';

import { isHiddenChannel } from '~/lib/hidden';
import { ChannelStore } from '~/lib/modules';

/**
 * @description Stops Discord from requesting messages of hidden channels, which would only fail with a 403.
 * Patches `fetchMessages` on Discord's message actions and clears the channel's loading state.
 */
export function patchFetcher(): void {
	const MessageActions = metro.findByProps('fetchMessages', 'sendMessage');

	if (!MessageActions) {
		logger.warn('Fetch guard skipped: Discord moved fetchMessages.');

		return;
	}

	const ChannelMessages = metro.findByProps('getOrCreate', 'forEach');

	patcher.instead(MessageActions, 'fetchMessages', ({ args, original, this: self }) => {
		const channelId = args[0]?.channelId;

		if (channelId && isHiddenChannel(ChannelStore.getChannel(channelId))) {
			const state = ChannelMessages?.getOrCreate?.(channelId);

			if (state) state.loadingMore = false;

			return Promise.resolve();
		}

		return original.apply(self, args);
	});
}
