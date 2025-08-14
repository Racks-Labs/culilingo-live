'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  User, Trophy, Target, Calendar, Star, 
  TrendingUp, BookOpen, Clock, Award
} from 'lucide-react';
import { Navigation } from '@/components/layout/navigation';

const userStats = {
  name: 'María García',
  level: 'A2',
  points: 1250,
  streak: 12,
  lessonsCompleted: 28,
  accuracy: 87,
  studyTime: 45, // hours
  categories: [
    { name: 'Viajes', progress: 75, accuracy: 92 },
    { name: 'Trabajo', progress: 60, accuracy: 85 },
    { name: 'Vida Cotidiana', progress: 90, accuracy: 89 },
    { name: 'Entretenimiento', progress: 45, accuracy: 83 }
  ],
  achievements: [
    { id: 1, name: 'Primera Lección', description: 'Completaste tu primera lección', icon: '🎯', earned: true },
    { id: 2, name: 'Racha de 7 días', description: 'Mantuviste una racha de 7 días', icon: '🔥', earned: true },
    { id: 3, name: 'Precisión del 90%', description: 'Lograste 90% de precisión', icon: '🎯', earned: false },
    { id: 4, name: 'Explorador', description: 'Completaste lecciones de 5 categorías', icon: '🗺️', earned: false }
  ]
};

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-6xl mx-auto py-8 px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mi Perfil</h1>
          <p className="text-gray-600">Revisa tu progreso y estadísticas de aprendizaje</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-2xl">{userStats.name}</CardTitle>
                <Badge className="bg-primary">{userStats.level} - Elemental</Badge>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <Trophy className="w-6 h-6 text-blue-600 mx-auto mb-1" />
                    <p className="text-2xl font-bold text-blue-900">{userStats.points}</p>
                    <p className="text-sm text-blue-700">Puntos</p>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <Target className="w-6 h-6 text-orange-600 mx-auto mb-1" />
                    <p className="text-2xl font-bold text-orange-900">{userStats.streak}</p>
                    <p className="text-sm text-orange-700">Días seguidos</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Lecciones completadas</span>
                    <span className="font-semibold">{userStats.lessonsCompleted}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Precisión promedio</span>
                    <span className="font-semibold">{userStats.accuracy}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Tiempo de estudio</span>
                    <span className="font-semibold">{userStats.studyTime}h</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Progress & Stats */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress by Category */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Progreso por Categoría
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {userStats.categories.map((category, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{category.name}</span>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{category.progress}% completado</span>
                        <span>{category.accuracy}% precisión</span>
                      </div>
                    </div>
                    <Progress value={category.progress} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Logros
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {userStats.achievements.map((achievement) => (
                    <div
                      key={achievement.id}
                      className={`p-4 rounded-lg border-2 ${
                        achievement.earned
                          ? 'border-green-200 bg-green-50'
                          : 'border-gray-200 bg-gray-50 opacity-60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{achievement.icon}</div>
                        <div className="flex-1">
                          <h3 className={`font-semibold ${
                            achievement.earned ? 'text-green-900' : 'text-gray-600'
                          }`}>
                            {achievement.name}
                          </h3>
                          <p className={`text-sm ${
                            achievement.earned ? 'text-green-700' : 'text-gray-500'
                          }`}>
                            {achievement.description}
                          </p>
                        </div>
                        {achievement.earned && (
                          <Badge className="bg-green-500">
                            Obtenido
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Weekly Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Resumen Semanal
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2">
                  {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((day, index) => {
                    const isActive = index < 5; // Mock data - first 5 days active
                    return (
                      <div key={day} className="text-center">
                        <p className="text-xs text-gray-600 mb-2">{day}</p>
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          isActive 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-gray-100 text-gray-400'
                        }`}>
                          {isActive ? <BookOpen className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}