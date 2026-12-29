import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Vikas Verma | Full-Stack Developer & AI Engineering Enthusiast',
  description: 'Portfolio of Vikas Verma — PHP and Laravel full-stack developer building reliable web applications and exploring AI engineering.',
  keywords: ['Vikas Verma', 'PHP Developer', 'Laravel Developer', 'Full-Stack Developer', 'AI Engineer'],
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
