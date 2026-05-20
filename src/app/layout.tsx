import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import type { Metadata } from "next";

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'The Saffron Tree | Luxury Aquarium Restaurant Kolkata',
  description: 'An immersive fine dining experience blending royal Mughlai flavors with modern elegance and aquarium-inspired ambiance in Kolkata.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
