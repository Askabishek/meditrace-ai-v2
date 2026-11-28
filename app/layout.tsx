// Root layout placeholder: will define global shell, metadata, and shared UI layout.
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MediTrace AI',
  description: 'Personal medical intelligence assistant',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
