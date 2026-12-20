import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Umer Autos | Honda CD 70 & CG 125 Motorcycle Mechanic',
  description: 'Umer Autos provides motorcycle repair, maintenance, tuning and mechanical services for Honda CD 70 and Honda CG 125 motorcycles. Contact us for service and repair.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
