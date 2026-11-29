import { flux, metro } from '@unbound-app/api';

/**
 * Handles several features share. Both lookups are lazy, so they are safe at the top of a file.
 * Anything only one feature uses is looked up inside that feature.
 */
export const ChannelStore = flux.getStore('Channel');
export const PermissionsStore = metro.findByProps('can', 'getChannelPermissions');
