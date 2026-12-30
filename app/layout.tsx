import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Loop — Stop prompting. Start looping.',
  description: 'A local-first autonomous AI engineering team for macOS.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
