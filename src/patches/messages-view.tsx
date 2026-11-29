import { metro, patcher } from '@unbound-app/api';
import { settings } from '@unbound-app/settings';

import { HiddenChannelNotice } from '~/components/hidden-channel-notice';
import { isHiddenChannel } from '~/lib/hidden';

/**
 * @description Replaces the message list of a hidden channel with a notice.
 * Patches the render of Discord's `MessagesConnected` and reads the channel from its props.
 */
export function patchMessagesView(): void {
	const MessagesConnected = metro.findByName('MessagesConnected', { interop: false });

	if (!MessagesConnected) {
		logger.warn('Hidden channel notice skipped: Discord moved MessagesConnected.');

		return;
	}

	patcher.react.after(MessagesConnected, 'default', ({ props, result }) => {
		if (!settings.showHiddenNotice || !result) return;

		const channel = props?.channel ?? result?.props?.channel;

		if (!isHiddenChannel(channel)) return;

		return <HiddenChannelNotice channel={channel} />;
	});
}
