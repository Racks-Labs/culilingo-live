import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';
import { Categories } from '@/components/landing/categories';
import { Testimonials } from '@/components/landing/testimonials';
import { CTA } from '@/components/landing/cta';
import { Navigation } from '@/components/layout/navigation';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Features />
      <Categories />
      <Testimonials />
      <CTA />
    </main>
  );
}