import { patcher } from '@unbound-app/api';
import {
  captureOriginalCan,
  isHiddenChannel,
  isViewChannelPermission,
} from '~/lib/hidden';
import { ChannelRecordModule, PermissionsStore } from '~/lib/modules';

/**
 * Exposes hidden channels in the guild channel list by overriding `VIEW_CHANNEL`
 * checks on `PermissionStore.can` and `PermissionStore.canBasicChannel`, and
 * attaching a scoped `isHidden()` helper on `ChannelRecordBase`.
 * Unbound's Addon Scope automatically restores everything when the plugin stops.
 */
export function startPermissionsFeature(): void {
  if (!PermissionsStore) {
    logger.warn('PermissionStore was not found; hidden channels cannot be revealed.');
    return;
  }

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

  if (typeof PermissionsStore.can === 'function') {
    patcher.after(PermissionsStore, 'can', ({ args, result }) => {
      if (isViewChannelPermission(args[0]) && args[1]) {
        return true;
      }
      return result;
    });
  }

  if (typeof PermissionsStore.canBasicChannel === 'function') {
    patcher.after(PermissionsStore, 'canBasicChannel', ({ args, result }) => {
      if (isViewChannelPermission(args[0]) && args[1]) {
        return true;
      }
      return result;
    });
  }

  logger.log('PermissionStore patches active.');
}
