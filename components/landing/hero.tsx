'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Play, Star, Users, BookOpen } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary/10 to-accent/10 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                Aprende inglés con
                <span className="text-primary block">escenas de video</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-lg">
                Mejora tu inglés de forma natural con lecciones interactivas basadas en videos reales. 
                Practica, gana puntos y compite con otros estudiantes.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/onboarding">
                <Button className="btn-gradient px-8 py-3 text-lg h-auto">
                  Comenzar gratis
                </Button>
              </Link>
              <Button variant="outline" className="px-8 py-3 text-lg h-auto">
                <Play className="w-5 h-5 mr-2" />
                Ver demo
              </Button>
            </div>

            <div className="flex items-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span>4.9/5 estrellas</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span>50K+ estudiantes</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                <span>500+ lecciones</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <Card className="card-hover bg-white shadow-2xl">
              <CardContent className="p-8">
                <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-700 rounded-lg mb-6 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Play className="w-16 h-16 text-white" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/80 text-white p-2 rounded text-sm">
                      "Hello, how can I help you today?"
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="w-4 h-4 bg-green-500 rounded-full flex-shrink-0"></div>
                    <span className="text-sm">¿Cuál es el significado de "help"?</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <Button variant="outline" className="justify-start">A) Ayudar</Button>
                    <Button variant="outline" className="justify-start">B) Preguntar</Button>
                    <Button variant="outline" className="justify-start">C) Saludar</Button>
                    <Button variant="outline" className="justify-start">D) Comprar</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}