import { i18n } from '@unbound-app/api';
import { ConstantsModule, PermissionsStore } from '~/lib/modules';

const DISCORD_EPOCH = 1420070400000n;

/**
 * DM (1) and Group DM (3) channel types are never hidden guild channels.
 */
const DM_CHANNEL_TYPES = new Set([1, 3]);

let originalCan: ((permission: unknown, channel: unknown) => boolean) | null = null;

/**
 * Captures the unpatched `PermissionsStore.can` reference before patching.
 */
export function captureOriginalCan(): void {
  if (!PermissionsStore?.can) return;
  originalCan = PermissionsStore.can.__original ?? PermissionsStore.can;
}

/**
 * Resolves Discord's `VIEW_CHANNEL` permission flag (supports both BigInt and Number).
 */
export function getViewChannelPermission(): bigint | number {
  return ConstantsModule?.Permissions?.VIEW_CHANNEL ?? 1024n;
}

/**
 * Determines whether a Discord channel record is hidden from the current user.
 */
export function isHiddenChannel(channel: any): boolean {
  if (!channel || DM_CHANNEL_TYPES.has(channel.type)) {
    return false;
  }

  const canFn = originalCan ?? PermissionsStore?.can;
  if (typeof canFn !== 'function') {
    return false;
  }

  try {
    return !canFn.call(PermissionsStore, getViewChannelPermission(), channel);
  } catch {
    return false;
  }
}

/**
 * Converts a 64-bit Discord snowflake string into a localized date string
 * using BigInt bit-shifting (avoids IEEE-754 53-bit precision loss).
 */
export function parseSnowflakeDate(snowflake?: string | null): string | null {
  if (!snowflake) return null;

  try {
    const timestamp = (BigInt(snowflake) >> 22n) + DISCORD_EPOCH;
    const date = new Date(Number(timestamp));
    if (Number.isNaN(date.getTime())) {
      return i18n.format('HIDDEN_CHANNEL_DATE_ERROR');
    }
    return date.toLocaleString();
  } catch (err) {
    logger.error('Failed to parse channel snowflake', err);
    return i18n.format('HIDDEN_CHANNEL_DATE_ERROR');
  }
}
