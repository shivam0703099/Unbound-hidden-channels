import { patcher } from '@unbound-app/api';
import {
  captureOriginalCan,
  isHiddenChannel,
  isViewChannelPermission,
} from '~/lib/hidden';
import { ChannelRecordModule, ChannelStore, PermissionsStore } from '~/lib/modules';

function resolveOwner(obj: any, method: string): any {
  if (!obj) return null;
  if (Object.prototype.hasOwnProperty.call(obj, method) && typeof obj[method] === 'function') {
    return obj;
  }
  const proto = Object.getPrototypeOf(obj);
  if (proto && typeof proto[method] === 'function') {
    return proto;
  }
  return typeof obj[method] === 'function' ? obj : null;
}

/**
 * Counts how many hidden channels Discord actually sent into ChannelStore.
 */
export function getHiddenChannelStats(): { hidden: number; total: number; patched: boolean } {
  let total = 0;
  let hidden = 0;

  try {
    const raw =
      ChannelStore?.getMutableAllChannels?.() ??
      ChannelStore?.getChannels?.() ??
      {};
    const channels = Array.isArray(raw) ? raw : Object.values(raw);
    for (const ch of channels) {
      if (!ch || typeof ch !== 'object') continue;
      total++;
      if (isHiddenChannel(ch)) hidden++;
    }
  } catch (err) {
    logger.warn('Failed to scan ChannelStore for diagnostics', err);
  }

  return { hidden, total, patched: Boolean(PermissionsStore) };
}

/**
 * Exposes hidden channels in the guild channel list by overriding `VIEW_CHANNEL`
 * checks on `PermissionStore` (instance or prototype) and forcing a Flux update.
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

  for (const method of ['can', 'canBasicChannel', 'canWithPartialContext'] as const) {
    const target = resolveOwner(PermissionsStore, method);
    if (!target) continue;

    patcher.after(target, method, ({ args, result }) => {
      if (isViewChannelPermission(args[0]) && args[1]) {
        return true;
      }
      return result;
    });
  }

  try {
    PermissionsStore.emitChange?.();
  } catch {
    // Ignore if store has not finished initializing yet
  }

  logger.log('PermissionStore patches active.');
}
