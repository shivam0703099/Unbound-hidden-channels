import { metro } from '@unbound-app/api';
import { format } from '@unbound-app/i18n';

import { PermissionsStore } from '~/lib/modules';

const DISCORD_EPOCH = 1420070400000n;

/** DM (1) and group DM (3) channels are never hidden guild channels. */
const PRIVATE_CHANNEL_TYPES = new Set([1, 3]);

let viewChannel: bigint | number | undefined;
let inspecting = false;

/**
 * @description Discord's `VIEW_CHANNEL` permission flag, read once on first use.
 * @returns The flag, as a BigInt or a number depending on the Discord build.
 */
export function getViewChannelPermission(): bigint | number {
	viewChannel ??= metro.common.Constants?.Permissions?.VIEW_CHANNEL ?? 1024n;

	return viewChannel!;
}

/**
 * @description Whether `PermissionsStore.can` is being called by `isHiddenChannel`.
 * The permissions patch reads it so it never hides the real answer from this check.
 */
export function isInspecting(): boolean {
	return inspecting;
}

/**
 * @description Decides whether a channel record is hidden from the current user, by asking the
 * real `can(VIEW_CHANNEL)` while the permissions patch is bypassed.
 * @param channel A Discord channel record.
 * @returns `true` when the user lacks `VIEW_CHANNEL` on a guild channel.
 */
export function isHiddenChannel(channel: any): boolean {
	if (!channel || PRIVATE_CHANNEL_TYPES.has(channel.type)) return false;
	if (!(channel.guild_id ?? channel.guildId)) return false;
	if (!PermissionsStore) return false;

	inspecting = true;

	try {
		return !PermissionsStore.can(getViewChannelPermission(), channel);
	} catch {
		return false;
	} finally {
		inspecting = false;
	}
}

/**
 * @description Turns a 64-bit Discord snowflake into a local date string, using BigInt so the
 * 53-bit limit of a number doesn't corrupt it.
 * @param snowflake A message id.
 * @returns The date, a localized error message when the id is malformed, or `null` without an id.
 */
export function parseSnowflakeDate(snowflake?: string | null): string | null {
	if (!snowflake) return null;

	try {
		const timestamp = (BigInt(snowflake) >> 22n) + DISCORD_EPOCH;
		const date = new Date(Number(timestamp));

		if (Number.isNaN(date.getTime())) return format('HIDDEN_CHANNEL_DATE_ERROR');

		return date.toLocaleString();
	} catch (error) {
		logger.error('Failed to parse channel snowflake', error);

		return format('HIDDEN_CHANNEL_DATE_ERROR');
	}
}
