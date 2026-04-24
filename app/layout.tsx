import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'JobBoard — Find & Post Jobs',
  description: 'A modern job board platform where professionals can post and discover job opportunities.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
