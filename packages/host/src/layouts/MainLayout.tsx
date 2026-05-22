import type { ReactNode, JSX } from 'react';
import { Nav } from '../components/Nav';

interface Props {
  children: ReactNode;
}

export function MainLayout({ children }: Props): JSX.Element {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Nav />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl">
        {children}
      </main>
      <footer className="bg-gray-800 text-white text-center py-4 text-sm">
        © 2026 My MFE App
      </footer>
    </div>
  );
}
