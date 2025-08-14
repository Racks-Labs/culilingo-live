import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plane, Briefcase, Film, Coffee, BookOpen, Music } from 'lucide-react';

const categories = [
  {
    icon: Plane,
    title: 'Viajes',
    description: 'Hoteles, aeropuertos, restaurantes',
    lessons: 42,
    color: 'bg-blue-500'
  },
  {
    icon: Briefcase,
    title: 'Trabajo',
    description: 'Reuniones, presentaciones, emails',
    lessons: 38,
    color: 'bg-green-500'
  },
  {
    icon: Film,
    title: 'Series y Películas',
    description: 'Diálogos y situaciones populares',
    lessons: 55,
    color: 'bg-purple-500'
  },
  {
    icon: Coffee,
    title: 'Vida Cotidiana',
    description: 'Conversaciones del día a día',
    lessons: 47,
    color: 'bg-orange-500'
  },
  {
    icon: BookOpen,
    title: 'Académico',
    description: 'Clases, estudios, universidad',
    lessons: 31,
    color: 'bg-indigo-500'
  },
  {
    icon: Music,
    title: 'Entretenimiento',
    description: 'Música, eventos, cultura',
    lessons: 28,
    color: 'bg-pink-500'
  }
];

export function Categories() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explora por Categorías
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Elige los temas que más te interesen y aprende inglés en contextos reales y relevantes para tu vida
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <Card key={index} className="card-hover cursor-pointer group">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mb-2`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <Badge variant="secondary">{category.lessons} lecciones</Badge>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{category.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}