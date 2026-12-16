// Photos and fonts are cached for a year. When one changes, give it a new file name.
const year = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
export default {
  images: { unoptimized: true }, devIndicators: false, poweredByHeader: false,
  async headers() { return [{ source: '/img/:path*', headers: year }, { source: '/fonts/:path*', headers: year }]; },
};
