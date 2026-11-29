import { assets } from '@unbound-app/api';

/**
 * @description Finds a lock icon asset id, trying the names used across Discord builds.
 * @returns The asset id, or `undefined` when this build has none of them.
 */
export function getLockAssetId(): number | undefined {
	return (
		assets.getIdByName('nsfw_gate_lock') ??
		assets.getIdByName('LockIcon') ??
		assets.getIdByName('ic_lock_24px')
	);
}
