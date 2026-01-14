import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Philosophy from '@/components/Philosophy';
import Fleet from '@/components/Fleet';
import Contact from '@/components/Contact';

export default function HomePage() {
  return (
    <main className="bg-black text-white w-full overflow-hidden">
      <Navbar />
      <Hero />
      <Philosophy />
      <Services />
      <Fleet />
      <div className="h-24 bg-black" />
      <Contact />
      <footer className="py-8 bg-black border-t border-white/5 text-center text-gray-600 text-xs uppercase tracking-widest">
        &copy; 2026 Massimo. All rights reserved.
      </footer>
    </main>
  );
}
