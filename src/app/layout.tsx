import type { Metadata } from 'next';
import { Inter, Fira_Code, Patrick_Hand } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-code',
  display: 'swap',
});

const patrickHand = Patrick_Hand({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-hand',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'StudyTheSkill – Learn DBMS, DSA & Python with Interactive Visuals',
    template: '%s | StudyTheSkill',
  },
  description:
    'Learn Python, DBMS and Data Structures & Algorithms through hand-drawn visuals, interactive animations, and quizzes. Free, beginner-friendly CS learning platform.',
  metadataBase: new URL('https://studytheskill.com'),
  authors: [{ name: 'StudyTheSkill' }],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    siteName: 'StudyTheSkill',
    title: 'StudyTheSkill – Learn DBMS, DSA & Python with Interactive Visuals',
    description:
      'Learn Python, DBMS and Data Structures & Algorithms through hand-drawn visuals, interactive animations, and quizzes.',
    url: 'https://studytheskill.com',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StudyTheSkill – Learn DBMS, DSA & Python with Interactive Visuals',
    description:
      'Learn Python, DBMS and Data Structures & Algorithms through hand-drawn visuals, interactive animations, and quizzes.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${firaCode.variable} ${patrickHand.variable}`} suppressHydrationWarning>
      <head>
        <script
          id="regional-consent-defaults"
          dangerouslySetInnerHTML={{ __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('consent', 'default', {
              region: [
                'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR',
                'DE', 'GR', 'HU', 'IS', 'IE', 'IT', 'LV', 'LI', 'LT', 'LU',
                'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
                'GB', 'CH'
              ],
              analytics_storage: 'denied',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied'
            });
          ` }}
        />
      </head>
      <body>
        {children}

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-HEX3DQK3E7"
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`
            gtag('js', new Date());
            gtag('config', 'G-HEX3DQK3E7');
          `}
        </Script>
      </body>
    </html>
  );
}
