import { patcher } from '@unbound-app/api';

import { patchChannelList } from '~/patches/channel-list';
import { patchFetcher } from '~/patches/fetcher';
import { patchMembersView } from '~/patches/members-view';
import { patchMessagesView } from '~/patches/messages-view';
import { patchNotifications } from '~/patches/notifications';
import { patchPermissions } from '~/patches/permissions';

export function start() {
	patchPermissions();
	patchNotifications();
	patchFetcher();
	patchChannelList();
	patchMessagesView();
	patchMembersView();
}

export function stop() {
	// Removes this plugin's patches and puts back the `isHidden` helper it assigned.
	patcher.unpatchAll();
}
