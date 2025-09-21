import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
import './globals.css';
import '../styles/casa-tokens.css';
import '../styles/casa-theme.css';
import '../styles/font-override.css';

const montserrat = Montserrat({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Casa Digit(t)al',
  description: 'Criação de sites profissionais com WordPress e Next.js',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={montserrat.className}>{children}</body>
    </html>
  );
}