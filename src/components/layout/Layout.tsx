import { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFAF0] print:bg-white text-[#0A0A0A] selection:bg-[#E8B94A] selection:text-[#0A0A0A]">
      <div className="print:hidden">
        <Navbar />
      </div>
      <main className="flex-1">
        {children}
      </main>
      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
