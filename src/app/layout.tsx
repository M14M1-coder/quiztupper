import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import FloatingShapes from '@/components/ui/FloatingShapes';

export const metadata: Metadata = {
  title: 'TupperQuiz',
  description: 'Descubra os produtos Tupperware perfeitos para sua casa com nosso quiz divertido!',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Playfair+Display:wght@700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased relative">
        <FloatingShapes />
        <main className="relative z-10">{children}</main>
        <Toaster />
      </body>
    </html>
  );
}
