import { patcher } from '@unbound-app/api';
import { isHiddenChannel } from '~/lib/hidden';
import {
  ChannelMessagesPayloads,
  ChannelStore,
  MessageFetcher,
} from '~/lib/modules';

/**
 * Intercepts `fetchMessages` for hidden channels so Discord never sends
 * unauthorized 403 REST requests and immediately clears the loading spinner.
 */
export function startFetcherFeature(): void {
  if (!MessageFetcher?.fetchMessages) return;

  patcher.instead(MessageFetcher, 'fetchMessages', ({ args, original, this: self }) => {
    const payload = args[0];
    const channelId = payload?.channelId;
    const channel = channelId ? ChannelStore?.getChannel?.(channelId) : null;

    if (isHiddenChannel(channel)) {
      const messages = ChannelMessagesPayloads?.getOrCreate?.(channelId);
      if (messages) {
        messages.loadingMore = false;
      }
      return;
    }

    return original.apply(self, args);
  });
}
