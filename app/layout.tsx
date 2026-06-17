import type {Metadata} from 'next';
import './globals.css';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'BoltFetch Documentation',
  description: 'Fast, flexible, and type-safe HTTP client wrapper around the native fetch API',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} dark`}>
      <body className="font-sans antialiased text-zinc-100 bg-[#070A0F]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
