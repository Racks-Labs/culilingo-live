import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Play, Zap, Trophy, BarChart3, Clock, Globe } from 'lucide-react';

const features = [
  {
    icon: Play,
    title: 'Videos Interactivos',
    description: 'Aprende con escenas reales de películas, series y situaciones cotidianas con subtítulos y controles avanzados.'
  },
  {
    icon: Zap,
    title: 'Ejercicios Dinámicos',
    description: 'Responde preguntas de comprensión inmediatamente después de ver cada escena y recibe feedback instantáneo.'
  },
  {
    icon: Trophy,
    title: 'Sistema de Puntos',
    description: 'Gana puntos, mantén tu racha diaria y desbloquea medallas mientras progresas en tu aprendizaje.'
  },
  {
    icon: BarChart3,
    title: 'Progreso Detallado',
    description: 'Visualiza tu avance por categorías, precisión en respuestas y tiempo de estudio con gráficos claros.'
  },
  {
    icon: Clock,
    title: 'Ritmo Flexible',
    description: 'Controla la velocidad de reproducción, repite fragmentos y estudia a tu propio ritmo desde cualquier dispositivo.'
  },
  {
    icon: Globe,
    title: 'Contenido Variado',
    description: 'Explora lecciones organizadas por niveles (A1-C1) y categorías como viajes, trabajo, entretenimiento y más.'
  }
];

export function Features() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ¿Por qué elegir Culilingo?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Una experiencia de aprendizaje completa diseñada para que domines el inglés de forma natural y efectiva
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="card-hover border-0 shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}