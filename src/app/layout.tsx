import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import { Navbar } from '@/components/ui/navbar';
import './globals.css';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'] as const,
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DevRoast - Roast Your Code',
  description: 'Get your code professionally roasted',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <body className="antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
