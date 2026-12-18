import '@fontsource-variable/fraunces/soft.css';
import '@fontsource/nunito-sans/400.css';
import '@fontsource/nunito-sans/600.css';
import '@fontsource/nunito-sans/700.css';
import './globals.css';

export const metadata = {
  title: 'Bliss Ubud Spa Resort | Rice-field spa resort in Ubud, Bali',
  description: 'Family-run spa resort among the rice fields of Sanggingan, north Ubud: private pool villas and suites, three pools, a bamboo yoga shala, Bliss Spa and healing packages.',
  icons: { icon: '/img/flower.png' },
};
export const viewport = { themeColor: '#1F3B2C' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
