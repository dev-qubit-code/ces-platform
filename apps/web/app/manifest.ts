import type {MetadataRoute} from 'next';
import {SITE_DESCRIPTION, SITE_NAME, SITE_SHORT_NAME} from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_SHORT_NAME,
    description: SITE_DESCRIPTION,
    lang: 'ar',
    dir: 'rtl',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#EEF5FA',
    theme_color: '#1C2A39',
    categories: ['education', 'productivity'],
    icons: [
      {
        src: '/icon.png',
        sizes: '96x96',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/apple-icon.png',
        sizes: '96x96',
        type: 'image/png',
        purpose: 'maskable'
      }
    ]
  };
}
