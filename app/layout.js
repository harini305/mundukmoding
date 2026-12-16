import './globals.css';
export const metadata = {
  metadataBase: new URL('https://mundukmodingplantation.vercel.app'),
  title: 'Munduk Moding Plantation | Coffee plantation resort in North Bali',
  description: 'Villas and suites on a working coffee plantation, 1,200 metres up in North Bali. See the pools, pick your villa, and plan your stay by WhatsApp.',
  openGraph: { images: ['/img/h1.webp'] },
};
export const viewport = { themeColor: '#2F442E' };
export default function Layout({ children }) {
  return <html lang="en"><head>
    <link rel="preload" href="/fonts/corben-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
    <link rel="preload" href="/fonts/mulish-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
  </head><body>{children}</body></html>;
}
