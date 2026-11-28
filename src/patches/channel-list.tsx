import { metro, patcher, utils } from '@unbound-app/api';
import { settings } from '@unbound-app/settings';
import { Lock } from '~/components/Lock';
import { isHiddenChannel } from '~/lib/hidden';
import { BaseChannelItemModule } from '~/lib/modules';

const { React, ReactNative } = metro.common;
const { View } = ReactNative;

/**
 * Appends a lock badge to hidden channel rows and channel headers.
 */
export function startChannelListFeature(): void {
  if (BaseChannelItemModule?.default) {
    patcher.after(BaseChannelItemModule, 'default', ({ args, result }) => {
      if (!settings.showLockIcon || !result) return result;

      const info = args[0];
      const match = utils.findInTree(info, (node: any) => Boolean(node?.channel));
      const channel = match?.channel;
      if (!isHiddenChannel(channel)) return result;

      const rowContainer = utils.react.findInTree(
        result,
        (node: any) => node !== result && Array.isArray(node?.props?.children),
      );

      if (rowContainer?.props?.children) {
        const insertIndex = Math.min(4, rowContainer.props.children.length);
        rowContainer.props.children.splice(insertIndex, 0, <Lock key="shc-lock" />);
      }

      return result;
    });
  }

  if (typeof View?.render === 'function') {
    const unpatchHeaderFinder = patcher.after(View, 'render', ({ result }) => {
      if (!result) return result;

      const headerNode = utils.react.findInTree(
        result,
        (node: any) => node?.props?.channel && node?.props?.isRulesChannel !== undefined,
      );

      if (!headerNode?.type?.type) return result;

      patcher.after(headerNode.type, 'type', ({ args, result: headerTree }) => {
        if (!settings.showLockIcon || !headerTree) return headerTree;

        const channel = args[0]?.channel;
        if (!isHiddenChannel(channel)) return headerTree;

        const titleRow = utils.react.findInTree(
          headerTree,
          (node: any) => node !== headerTree && Array.isArray(node?.props?.children),
        );

        if (titleRow?.props?.children) {
          titleRow.props.children.push(<Lock key="shc-header-lock" />);
        }

        return headerTree;
      });

      unpatchHeaderFinder();
      return result;
    });
  }
}
