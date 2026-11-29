import { metro, patcher } from '@unbound-app/api';

import { getViewChannelPermission, isHiddenChannel, isInspecting } from '~/lib/hidden';
import { PermissionsStore } from '~/lib/modules';

/**
 * @description Makes hidden channels show up in the channel list.
 * Patches `can` on Discord's permissions store so `VIEW_CHANNEL` is always granted, and assigns an
 * `isHidden()` helper to `ChannelRecordBase`. `isHiddenChannel` bypasses the patch to read the real answer.
 */
export function patchPermissions(): void {
	if (!PermissionsStore) {
		logger.warn('Permissions skipped: Discord moved PermissionsStore.');

		return;
	}

	patcher.after(PermissionsStore, 'can', ({ args }) => {
		if (isInspecting()) return;

		// Loose equality: the flag is a BigInt on some builds and a number on others.
		if (args[0] == getViewChannelPermission()) return true;
	});

	const ChannelRecord = metro.findByProps('ChannelRecordBase');

	if (!ChannelRecord?.ChannelRecordBase?.prototype) {
		logger.warn('isHidden helper skipped: Discord moved ChannelRecordBase.');

		return;
	}

	patcher.assign(ChannelRecord.ChannelRecordBase.prototype, 'isHidden', function (this: unknown) {
		return isHiddenChannel(this);
	});
}
