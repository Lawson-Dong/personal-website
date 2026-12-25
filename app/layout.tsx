import type { Metadata } from 'next';
import 'katex/dist/katex.min.css';
import './globals.css';
import { ThemeProvider } from '@/components/theme';
import { NotebookFrame } from '@/components/notebook-frame';
import './portal.css';
import { SiteCursor } from '@/components/site-cursor';
import './cursor.css';

const title = 'Lawson Dong — AI Algorithms & Embodied AI Data Infrastructure';
const description = 'Lawson Dong’s field notes on AI algorithms and data infrastructure for embodied AI. Projects include WaterPipe AI, TailNet, and experiments with pretrained ResNets.';

export const metadata: Metadata = {
  title: { default: title, template: '%s — Lawson Dong' },
  description,
  openGraph: { title, description, type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body><ThemeProvider><NotebookFrame>{children}</NotebookFrame><SiteCursor/></ThemeProvider></body></html>;
}
