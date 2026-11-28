import { defineSettings, setting } from '@unbound-app/settings/schema';

export default defineSettings({
  showLockIcon: setting.boolean({
    default: true,
    title: 'SETTING_SHOW_LOCK_ICON_TITLE',
    subtitle: 'SETTING_SHOW_LOCK_ICON_SUBTITLE',
  }),
  hideUnreads: setting.boolean({
    default: true,
    title: 'SETTING_HIDE_UNREADS_TITLE',
    subtitle: 'SETTING_HIDE_UNREADS_SUBTITLE',
  }),
  showHiddenNotice: setting.boolean({
    default: true,
    title: 'SETTING_SHOW_NOTICE_TITLE',
    subtitle: 'SETTING_SHOW_NOTICE_SUBTITLE',
  }),
  showChannelTopic: setting.boolean({
    default: true,
    title: 'SETTING_SHOW_TOPIC_TITLE',
    subtitle: 'SETTING_SHOW_TOPIC_SUBTITLE',
  }),
});
