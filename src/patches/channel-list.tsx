import { metro, patcher, utils } from '@unbound-app/api';
import { settings } from '@unbound-app/settings';

import { Lock } from '~/components/lock';
import { isHiddenChannel } from '~/lib/hidden';

/**
 * @description Adds a lock badge to hidden channel rows.
 * Patches the render of Discord's `BaseChannelItem` and appends the badge to its first row container.
 */
export function patchChannelList(): void {
	const BaseChannelItem = metro.findByName('BaseChannelItem', { interop: false });

	if (!BaseChannelItem) {
		logger.warn('Lock badge skipped: Discord moved BaseChannelItem.');

		return;
	}

	patcher.react.after(BaseChannelItem, 'default', ({ props, result }) => {
		if (!settings.showLockIcon || !result) return;

		const channel =
			props?.channel ?? utils.findInTree(props, (node: any) => Boolean(node?.channel), { maxDepth: 4 })?.channel;

		if (!isHiddenChannel(channel)) return;

		const row = utils.react.findInTree(
			result,
			(node: any) => node !== result && Array.isArray(node?.props?.children),
		);

		if (!row) return;

		row.props.children = [...row.props.children, <Lock key='shc-lock' />];
	});
}
