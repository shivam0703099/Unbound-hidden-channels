import { i18n, metro } from '@unbound-app/api';
import { settings } from '@unbound-app/settings';
import { parseSnowflakeDate } from '~/lib/hidden';
import { getLockAssetId, ThemeStore } from '~/lib/modules';

const { React, ReactNative } = metro.common;
const { Image, StyleSheet, Text, View } = ReactNative;

interface HiddenChannelNoticeProps {
  channel: {
    lastMessageId?: string | null;
    topic?: string | null;
  };
}

const baseStyles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 16,
  },
  header: {
    fontWeight: '700',
    fontSize: 22,
    textAlign: 'center',
  },
  description: {
    fontSize: 15,
    paddingTop: 8,
    textAlign: 'center',
    lineHeight: 21,
  },
  meta: {
    marginTop: 10,
    fontSize: 14,
    textAlign: 'center',
  },
});

/**
 * Splash screen displayed in place of the message list when opening a hidden channel.
 */
export const HiddenChannelNotice = React.memo(function HiddenChannelNotice({
  channel,
}: HiddenChannelNoticeProps) {
  const isLight = ThemeStore?.theme === 'light';
  const bg = isLight ? '#ffffff' : '#1e1f22';
  const titleColor = isLight ? '#060607' : '#f2f3f5';
  const bodyColor = isLight ? '#4e5058' : '#b5bac1';

  const lockIcon = getLockAssetId();
  const formattedDate = parseSnowflakeDate(channel?.lastMessageId);

  return (
    <View style={[baseStyles.container, { backgroundColor: bg }]}>
      {lockIcon ? <Image style={baseStyles.image} source={lockIcon} resizeMode="contain" /> : null}
      <Text style={[baseStyles.header, { color: titleColor }]}>
        {i18n.format('HIDDEN_CHANNEL_TITLE')}
      </Text>
      <Text style={[baseStyles.description, { color: bodyColor }]}>
        {i18n.format('HIDDEN_CHANNEL_DESCRIPTION')}
      </Text>
      {settings.showChannelTopic && channel?.topic ? (
        <Text style={[baseStyles.meta, { color: bodyColor }]}>
          {i18n.format('HIDDEN_CHANNEL_TOPIC', { topic: channel.topic })}
        </Text>
      ) : null}
      <Text style={[baseStyles.meta, { color: bodyColor }]}>
        {formattedDate
          ? i18n.format('HIDDEN_CHANNEL_LAST_MESSAGE', { date: formattedDate })
          : i18n.format('HIDDEN_CHANNEL_NO_MESSAGES')}
      </Text>
    </View>
  );
});

export default HiddenChannelNotice;
