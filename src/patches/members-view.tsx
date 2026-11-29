import { metro, patcher, utils } from '@unbound-app/api';
import { Image, StyleSheet, View } from 'react-native';

import { getLockAssetId } from '~/lib/assets';
import { isHiddenChannel } from '~/lib/hidden';

const styles = StyleSheet.create({
	centered: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
	},
	lockImage: {
		width: 75,
		height: 75,
	},
});

/**
 * @description Replaces the member list of a hidden channel with a centered lock.
 * Patches the render of Discord's `MainMembers`.
 */
export function patchMembersView(): void {
	const MainMembers = metro.findByName('MainMembers', { interop: false });

	if (!MainMembers) {
		logger.warn('Member list lock skipped: Discord moved MainMembers.');

		return;
	}

	patcher.react.after(MainMembers, 'default', ({ props, result }) => {
		if (!result) return;

		const channel =
			props?.channel ??
			utils.findInTree(props, (node: any) => Boolean(node?.channel), { maxDepth: 4 })?.channel ??
			utils.react.findInTree(result, (node: any) => Boolean(node?.props?.channel))?.props?.channel;

		if (!isHiddenChannel(channel)) return;

		const lockIcon = getLockAssetId();

		if (!lockIcon) return;

		return (
			<View style={styles.centered}>
				<Image style={styles.lockImage} source={lockIcon} resizeMode='contain' />
			</View>
		);
	});
}
