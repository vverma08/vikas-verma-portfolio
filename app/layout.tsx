import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { DM_Mono, DM_Sans, Manrope } from 'next/font/google';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-dm-mono',
  display: 'swap',
});

const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem('theme');
    var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export const metadata: Metadata = {
  metadataBase: new URL('https://vikas-verma-portfolio.vercel.app'),
  title: 'Vikas Verma | Full-Stack Developer & AI Engineer',
  description:
    'Portfolio of Vikas Verma — Full-Stack Developer specializing in Laravel, Symfony, Drupal, React, Next.js, Docker, cloud infrastructure and Python-powered AI solutions.',
  keywords: [
    'Vikas Verma',
    'Full-Stack Developer',
    'Software Engineer',
    'Laravel Developer',
    'Symfony Developer',
    'Drupal Developer',
    'React Developer',
    'Next.js Developer',
    'Python Developer',
    'AI Engineering',
  ],
  openGraph: {
    title: 'Vikas Verma | Full-Stack Developer & AI Engineer',
    description:
      'Building scalable web platforms, modern frontends, cloud infrastructure and AI-powered systems.',
    url: 'https://vikas-verma-portfolio.vercel.app',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vikas Verma | Full-Stack Developer & AI Engineer',
    description:
      'Building scalable web platforms, modern frontends, cloud infrastructure and AI-powered systems.',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${dmSans.variable} ${manrope.variable} ${dmMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
