import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Avengers: Doomsday Countdown',
    short_name: 'Doomsday',
    description: 'Countdown to Avengers: Doomsday — December 18, 2026.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0a0f',
    theme_color: '#dc2626',
    icons: [{ src: '/icon.png', sizes: '512x512', type: 'image/png' }],
  };
}
