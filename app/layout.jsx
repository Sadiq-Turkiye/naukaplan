import { Nunito, Inter, JetBrains_Mono } from 'next/font/google';
import SideContactBar from '@/components/SideContactBar';
import { SITE, TAB_TITLE } from '@/lib/site';
import './globals.css';
import './responsive.css';

// Nunito carries the headings; Inter runs the body copy and form controls.
const nunito = Nunito({
  subsets: ['latin', 'latin-ext'],
  weight: ['700', '800', '900'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://www.naukaplan.com'),
  title: {
    default: TAB_TITLE,
    template: '%s | Naukaplan',
  },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: { siteName: 'Naukaplan', locale: 'en_GB' },
  icons: {
    icon: [{ url: '/naukaplan-n.svg?v=3', type: 'image/svg+xml' }],
    shortcut: '/naukaplan-n.svg?v=3',
  },
};

export const viewport = { themeColor: '#B82025' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${nunito.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a className="skip" href="#main">Skip to content</a>
        <main id="main">{children}</main>
        <SideContactBar />
      </body>
    </html>
  );
}
