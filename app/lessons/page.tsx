'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Search, Filter, Play, Clock, Star, BookOpen, 
  Plane, Briefcase, Film, Coffee, GraduationCap, Music 
} from 'lucide-react';
import Link from 'next/link';
import { Navigation } from '@/components/layout/navigation';

const categoryIcons = {
  travel: Plane,
  work: Briefcase,
  entertainment: Film,
  daily: Coffee,
  academic: GraduationCap,
  culture: Music
};

const sampleLessons = [
  {
    id: 1,
    title: 'Reservando un hotel',
    description: 'Aprende frases útiles para hacer reservaciones hoteleras',
    category: 'travel',
    categoryName: 'Viajes',
    level: 'A2',
    duration: 8,
    rating: 4.8,
    completed: false,
    thumbnail: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 2,
    title: 'Reunión de equipo',
    description: 'Vocabulario y expresiones para reuniones de trabajo',
    category: 'work',
    categoryName: 'Trabajo',
    level: 'B1',
    duration: 12,
    rating: 4.9,
    completed: true,
    thumbnail: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 3,
    title: 'Escena de restaurante',
    description: 'Diálogos comunes en restaurantes y cafeterías',
    category: 'daily',
    categoryName: 'Vida Cotidiana',
    level: 'A2',
    duration: 6,
    rating: 4.7,
    completed: false,
    thumbnail: 'https://images.pexels.com/photos/3201921/pexels-photo-3201921.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 4,
    title: 'Entrevista de trabajo',
    description: 'Prepárate para entrevistas laborales en inglés',
    category: 'work',
    categoryName: 'Trabajo',
    level: 'B2',
    duration: 15,
    rating: 4.9,
    completed: false,
    thumbnail: 'https://images.pexels.com/photos/5673488/pexels-photo-5673488.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

export default function LessonsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');

  const filteredLessons = sampleLessons.filter(lesson => {
    const matchesSearch = lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lesson.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || lesson.category === categoryFilter;
    const matchesLevel = levelFilter === 'all' || lesson.level === levelFilter;
    
    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto py-8 px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Explorar Lecciones</h1>
          <p className="text-gray-600">Descubre lecciones interactivas para mejorar tu inglés</p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid gap-4 md:grid-cols-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Buscar lecciones..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Categoría" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las categorías</SelectItem>
                  <SelectItem value="travel">Viajes</SelectItem>
                  <SelectItem value="work">Trabajo</SelectItem>
                  <SelectItem value="entertainment">Entretenimiento</SelectItem>
                  <SelectItem value="daily">Vida Cotidiana</SelectItem>
                  <SelectItem value="academic">Académico</SelectItem>
                  <SelectItem value="culture">Cultura</SelectItem>
                </SelectContent>
              </Select>

              <Select value={levelFilter} onValueChange={setLevelFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Nivel" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los niveles</SelectItem>
                  <SelectItem value="A1">A1 - Principiante</SelectItem>
                  <SelectItem value="A2">A2 - Elemental</SelectItem>
                  <SelectItem value="B1">B1 - Intermedio</SelectItem>
                  <SelectItem value="B2">B2 - Intermedio Alto</SelectItem>
                  <SelectItem value="C1">C1 - Avanzado</SelectItem>
                  <SelectItem value="C2">C2 - Experto</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Más filtros
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Lessons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLessons.map((lesson) => {
            const CategoryIcon = categoryIcons[lesson.category as keyof typeof categoryIcons];
            
            return (
              <Card key={lesson.id} className="card-hover overflow-hidden">
                <div className="relative">
                  <div 
                    className="h-48 bg-cover bg-center"
                    style={{ backgroundImage: `url(${lesson.thumbnail})` }}
                  >
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <Play className="w-12 h-12 text-white" />
                    </div>
                  </div>
                  {lesson.completed && (
                    <Badge className="absolute top-3 right-3 bg-green-500">
                      Completada
                    </Badge>
                  )}
                </div>

                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2 mb-2">
                    <CategoryIcon className="w-4 h-4 text-primary" />
                    <Badge variant="secondary">{lesson.categoryName}</Badge>
                    <Badge variant="outline">{lesson.level}</Badge>
                  </div>
                  <CardTitle className="text-xl line-clamp-2">{lesson.title}</CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="text-gray-600 mb-4 line-clamp-2">{lesson.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{lesson.duration} min</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{lesson.rating}</span>
                    </div>
                  </div>

                  <Link href={`/lesson/${lesson.id}`}>
                    <Button className="w-full btn-gradient">
                      <Play className="w-4 h-4 mr-2" />
                      {lesson.completed ? 'Revisar' : 'Comenzar'}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredLessons.length === 0 && (
          <Card className="text-center p-12">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No se encontraron lecciones</h3>
            <p className="text-gray-600">Intenta ajustar tus filtros de búsqueda</p>
          </Card>
        )}
      </div>
    </div>
  );
}