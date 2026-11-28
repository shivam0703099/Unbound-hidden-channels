import { patcher } from '@unbound-app/api';
import {
  captureOriginalCan,
  getViewChannelPermission,
  isHiddenChannel,
} from '~/lib/hidden';
import { ChannelRecordModule, PermissionsStore } from '~/lib/modules';

/**
 * Exposes hidden channels in the guild channel list by overriding `VIEW_CHANNEL`
 * permission checks and attaching a scoped `isHidden()` helper on `ChannelRecordBase`.
 * Unbound's Addon Scope automatically restores both when the plugin stops.
 */
export function startPermissionsFeature(): void {
  captureOriginalCan();

  if (ChannelRecordModule?.ChannelRecordBase?.prototype) {
    patcher.assign(
      ChannelRecordModule.ChannelRecordBase.prototype,
      'isHidden',
      function (this: any) {
        return isHiddenChannel(this);
      },
    );
  }

  if (PermissionsStore?.can) {
    patcher.after(PermissionsStore, 'can', ({ args }) => {
      if (args[0] === getViewChannelPermission()) {
        return true;
      }
    });
  }
}
