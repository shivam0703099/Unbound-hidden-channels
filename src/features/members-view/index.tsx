import { metro, patcher, utils } from '@unbound-app/api';
import { isHiddenChannel } from '~/lib/hidden';
import { getLockAssetId, MainMembersModule } from '~/lib/modules';

const { React, ReactNative } = metro.common;
const { Image, StyleSheet, View } = ReactNative;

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
 * Replaces the member list drawer body with a centered lock icon for hidden channels.
 */
export function startMembersViewFeature(): void {
  if (!MainMembersModule?.default) return;

  patcher.after(MainMembersModule, 'default', ({ args, result }) => {
    if (!result) return result;

    const channelNode =
      utils.findInTree(args[0], (node: any) => Boolean(node?.channel)) ??
      utils.react.findInTree(result, (node: any) => Boolean(node?.props?.channel));

    const channel = channelNode?.channel ?? channelNode?.props?.channel;
    if (!isHiddenChannel(channel)) return result;

    const lockIcon = getLockAssetId();
    if (!lockIcon) return result;

    return (
      <View style={styles.centered}>
        <Image style={styles.lockImage} source={lockIcon} resizeMode="contain" />
      </View>
    );
  });
}
