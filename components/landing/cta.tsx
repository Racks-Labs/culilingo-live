import { Button } from '@/components/ui/button';
import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';

const benefits = [
  'Acceso gratuito por 7 días',
  'Sin límite de lecciones',
  'Progreso personalizado',
  'Cancela cuando quieras'
];

export function CTA() {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-primary to-accent text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          ¿Listo para dominar el inglés?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Únete a miles de estudiantes que ya están mejorando su inglés con Culilingo
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-2">
              <Check className="w-5 h-5 flex-shrink-0" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/onboarding">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100 text-lg px-8">
              Comenzar ahora
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary text-lg px-8">
            Ver precios
          </Button>
        </div>
      </div>
    </section>
  );
}