import type {Metadata} from 'next';
import { Inter, Lora } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'XMushroom Coffee | Premium Functional Adaptogens',
  description: 'Certified organic mushroom coffee and wellness supplements for sustainable energy, razor-sharp focus, and immune defense.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

