import type { Metadata } from 'next';
import { Manrope, Space_Grotesk } from 'next/font/google';
import './globals.css';

const fontSans = Manrope({
  subsets: ['latin'],
  variable: '--font-sans'
});

const fontDisplay = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display'
});

export const metadata: Metadata = {
  title: 'FinTrack - Dashboard Financiero',
  description: 'Dashboard financiero personal con Next.js, Zustand, Recharts, CSV y PDF.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${fontSans.variable} ${fontDisplay.variable}`}>
      <body>{children}</body>
    </html>
  );
}
