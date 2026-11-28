import { metro, patcher } from '@unbound-app/api';
import { settings } from '@unbound-app/settings';
import { HiddenChannelNotice } from '~/components/HiddenChannelNotice';
import { isHiddenChannel } from '~/lib/hidden';
import { MessagesConnectedModule } from '~/lib/modules';

const { React } = metro.common;

/**
 * Replaces the message list component with a localized hidden-channel splash screen
 * when the user opens a channel they do not have permission to view.
 */
export function startMessagesViewFeature(): void {
  if (!MessagesConnectedModule?.default) return;

  patcher.after(MessagesConnectedModule, 'default', ({ result }) => {
    if (!settings.showHiddenNotice || !result) return result;

    const channel = result?.props?.channel;
    if (!isHiddenChannel(channel)) return result;

    return <HiddenChannelNotice channel={channel} />;
  });
}
