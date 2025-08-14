'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ChevronRight, BookOpen } from 'lucide-react';
import { useRouter } from 'next/navigation';

const levels = [
  { id: 'A1', name: 'Principiante', description: 'Palabras y frases básicas' },
  { id: 'A2', name: 'Elemental', description: 'Conversaciones simples' },
  { id: 'B1', name: 'Intermedio', description: 'Situaciones familiares' },
  { id: 'B2', name: 'Intermedio Alto', description: 'Textos complejos' },
  { id: 'C1', name: 'Avanzado', description: 'Fluidez y espontaneidad' },
  { id: 'C2', name: 'Experto', description: 'Dominio casi nativo' }
];

const categories = [
  { id: 'travel', name: 'Viajes', emoji: '✈️' },
  { id: 'work', name: 'Trabajo', emoji: '💼' },
  { id: 'entertainment', name: 'Entretenimiento', emoji: '🎬' },
  { id: 'daily', name: 'Vida Cotidiana', emoji: '☕' },
  { id: 'academic', name: 'Académico', emoji: '📚' },
  { id: 'culture', name: 'Cultura', emoji: '🎭' }
];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [selectedLevel, setSelectedLevel] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const router = useRouter();

  const handleCategoryToggle = (categoryId: string) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleComplete = () => {
    // Here you would save the preferences to the user's profile
    router.push('/lessons');
  };

  const canProceed = step === 1 ? selectedLevel : selectedCategories.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <BookOpen className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold">Culilingo</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            ¡Bienvenido a Culilingo!
          </h1>
          <p className="text-gray-600">
            Personaliza tu experiencia de aprendizaje
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className={`w-3 h-3 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-gray-300'}`} />
          <div className={`w-8 h-1 ${step >= 2 ? 'bg-primary' : 'bg-gray-300'}`} />
          <div className={`w-3 h-3 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-gray-300'}`} />
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader>
            <CardTitle className="text-2xl">
              {step === 1 ? '¿Cuál es tu nivel de inglés?' : '¿Qué temas te interesan más?'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {step === 1 ? (
              <div className="space-y-3">
                {levels.map((level) => (
                  <div
                    key={level.id}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedLevel === level.id
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedLevel(level.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-3">
                          <Badge variant={selectedLevel === level.id ? 'default' : 'secondary'}>
                            {level.id}
                          </Badge>
                          <h3 className="font-semibold">{level.name}</h3>
                        </div>
                        <p className="text-gray-600 mt-1">{level.description}</p>
                      </div>
                      <ChevronRight className={`w-5 h-5 ${selectedLevel === level.id ? 'text-primary' : 'text-gray-400'}`} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-gray-600">Selecciona las categorías que más te interesan (puedes elegir varias):</p>
                <div className="grid grid-cols-2 gap-3">
                  {categories.map((category) => (
                    <div
                      key={category.id}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all text-center ${
                        selectedCategories.includes(category.id)
                          ? 'border-primary bg-primary/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleCategoryToggle(category.id)}
                    >
                      <div className="text-3xl mb-2">{category.emoji}</div>
                      <h3 className="font-semibold">{category.name}</h3>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-between pt-6">
              {step > 1 && (
                <Button variant="outline" onClick={() => setStep(step - 1)}>
                  Anterior
                </Button>
              )}
              <div className="ml-auto">
                {step < 2 ? (
                  <Button
                    className="btn-gradient"
                    disabled={!canProceed}
                    onClick={() => setStep(2)}
                  >
                    Continuar
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    className="btn-gradient"
                    disabled={!canProceed}
                    onClick={handleComplete}
                  >
                    Comenzar a aprender
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}