import { flux } from '@unbound-app/api';
import { Theme } from '@unbound-app/api/metro/stores';
import { format } from '@unbound-app/i18n';
import { settings } from '@unbound-app/settings';
import { memo } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { getLockAssetId } from '~/lib/assets';
import { parseSnowflakeDate } from '~/lib/hidden';

type HiddenChannelNoticeProps = {
	channel: {
		lastMessageId?: string | null;
		topic?: string | null;
	};
};

const styles = StyleSheet.create({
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
 * @description Replaces the message list of a hidden channel with a notice: a lock, an explanation,
 * the channel topic and the date of its last message.
 */
export const HiddenChannelNotice = memo(function HiddenChannelNotice({
	channel,
}: HiddenChannelNoticeProps) {
	const isLight = flux.useStore(Theme, (store: any) => store.theme === 'light');
	const background = isLight ? '#ffffff' : '#1e1f22';
	const titleColor = isLight ? '#060607' : '#f2f3f5';
	const bodyColor = isLight ? '#4e5058' : '#b5bac1';

	const lockIcon = getLockAssetId();
	const lastMessageDate = parseSnowflakeDate(channel?.lastMessageId);

	return (
		<View style={[styles.container, { backgroundColor: background }]}>
			{lockIcon ? <Image style={styles.image} source={lockIcon} resizeMode='contain' /> : null}
			<Text style={[styles.header, { color: titleColor }]}>{format('HIDDEN_CHANNEL_TITLE')}</Text>
			<Text style={[styles.description, { color: bodyColor }]}>
				{format('HIDDEN_CHANNEL_DESCRIPTION')}
			</Text>
			{settings.showChannelTopic && channel?.topic ? (
				<Text style={[styles.meta, { color: bodyColor }]}>
					{format('HIDDEN_CHANNEL_TOPIC', { topic: channel.topic })}
				</Text>
			) : null}
			<Text style={[styles.meta, { color: bodyColor }]}>
				{lastMessageDate
					? format('HIDDEN_CHANNEL_LAST_MESSAGE', { date: lastMessageDate })
					: format('HIDDEN_CHANNEL_NO_MESSAGES')}
			</Text>
		</View>
	);
});
