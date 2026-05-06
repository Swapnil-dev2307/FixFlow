import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FixFlow | Smart City Governance',
  description: 'IoT-based issue monitoring and citizen grievance reporting platform.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen bg-[#09090b] text-white">
        {children}
      </body>
    </html>
  );
}
