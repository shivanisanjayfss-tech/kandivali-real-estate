import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Flats in Kandivali East & West | Authorized Channel Partner Projects',
  description: 'Explore 1, 2 & 3 BHK luxury flats in Kandivali East & West from top builders (Godrej, Kalpataru, Ruparel, Dosti). Zero brokerage for home buyers.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-50 text-slate-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
