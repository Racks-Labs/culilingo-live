import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'María García',
    role: 'Estudiante universitaria',
    content: 'Culilingo cambió mi forma de aprender inglés. Los videos me ayudan a entender el contexto real y las preguntas refuerzan lo aprendido.',
    rating: 5,
    avatar: 'MG'
  },
  {
    name: 'Carlos Rodríguez',
    role: 'Profesional en marketing',
    content: 'Perfecto para mejorar mi inglés profesional. Las lecciones de trabajo me han ayudado mucho en mis presentaciones.',
    rating: 5,
    avatar: 'CR'
  },
  {
    name: 'Ana López',
    role: 'Preparando IELTS',
    content: 'La variedad de contenido y niveles es increíble. He mejorado mi comprensión auditiva significativamente en 3 meses.',
    rating: 5,
    avatar: 'AL'
  }
];

export function Testimonials() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Lo que dicen nuestros estudiantes
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Miles de estudiantes ya están mejorando su inglés con Culilingo
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-gray-700 mb-6 italic">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-primary text-white">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}