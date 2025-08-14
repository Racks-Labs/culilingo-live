'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Trophy, Medal, Award, Crown, TrendingUp, Users } from 'lucide-react';
import { Navigation } from '@/components/layout/navigation';

const weeklyLeaderboard = [
  { rank: 1, name: 'Carlos Mendoza', points: 890, streak: 7, level: 'B1', change: 2 },
  { rank: 2, name: 'Ana Silva', points: 850, streak: 6, level: 'A2', change: -1 },
  { rank: 3, name: 'Luis Torres', points: 820, streak: 5, level: 'B1', change: 1 },
  { rank: 4, name: 'María García', points: 780, streak: 12, level: 'A2', change: 0 },
  { rank: 5, name: 'José Ramírez', points: 750, streak: 4, level: 'A2', change: 3 },
  { rank: 6, name: 'Laura Castillo', points: 720, streak: 8, level: 'B2', change: -2 },
  { rank: 7, name: 'Pedro López', points: 690, streak: 3, level: 'A2', change: 1 },
  { rank: 8, name: 'Carmen Herrera', points: 660, streak: 9, level: 'B1', change: -1 }
];

const globalLeaderboard = [
  { rank: 1, name: 'Elena Rodriguez', points: 15420, streak: 45, level: 'C1', change: 0 },
  { rank: 2, name: 'Miguel Santos', points: 14890, streak: 38, level: 'B2', change: 1 },
  { rank: 3, name: 'Isabella García', points: 14320, streak: 42, level: 'C1', change: -1 },
  { rank: 4, name: 'David Morales', points: 13950, streak: 35, level: 'B2', change: 2 },
  { rank: 5, name: 'Sofia Vargas', points: 13680, streak: 28, level: 'B2', change: 1 }
];

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Crown className="w-6 h-6 text-yellow-500" />;
    case 2:
      return <Medal className="w-6 h-6 text-gray-400" />;
    case 3:
      return <Award className="w-6 h-6 text-amber-600" />;
    default:
      return (
        <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-sm font-bold text-gray-600">
          {rank}
        </div>
      );
  }
};

const getChangeIndicator = (change: number) => {
  if (change > 0) {
    return <span className="text-green-500 text-xs">↗ +{change}</span>;
  } else if (change < 0) {
    return <span className="text-red-500 text-xs">↘ {change}</span>;
  }
  return <span className="text-gray-400 text-xs">—</span>;
};

export default function RankingPage() {
  const [activeTab, setActiveTab] = useState('weekly');
  const currentUserRank = 4; // Mock current user position

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-4xl mx-auto py-8 px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Clasificación</h1>
          <p className="text-gray-600">Compite con otros estudiantes y sube en el ranking</p>
        </div>

        {/* Current User Position */}
        <Card className="mb-6 border-primary bg-gradient-to-r from-primary/5 to-accent/5">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Tu posición actual</h3>
                  <p className="text-gray-600">Sigue estudiando para subir en el ranking</p>
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">#{currentUserRank}</div>
                <div className="text-sm text-gray-600">780 puntos</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="weekly" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Semanal
            </TabsTrigger>
            <TabsTrigger value="global" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Global
            </TabsTrigger>
          </TabsList>

          <TabsContent value="weekly" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5" />
                  Ranking Semanal
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {weeklyLeaderboard.map((user, index) => (
                    <div
                      key={user.rank}
                      className={`flex items-center gap-4 p-4 rounded-lg ${
                        user.rank === currentUserRank
                          ? 'bg-primary/10 border-2 border-primary'
                          : 'bg-gray-50 hover:bg-gray-100'
                      } transition-colors`}
                    >
                      <div className="flex items-center gap-3">
                        {getRankIcon(user.rank)}
                        <Avatar>
                          <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{user.name}</h3>
                          <Badge variant="outline">{user.level}</Badge>
                        </div>
                        <p className="text-sm text-gray-600">
                          {user.streak} días seguidos
                        </p>
                      </div>
                      
                      <div className="text-right">
                        <div className="font-bold text-lg">{user.points}</div>
                        <div className="text-sm text-gray-600">puntos</div>
                      </div>
                      
                      <div className="w-12 text-center">
                        {getChangeIndicator(user.change)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="global" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Ranking Global
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {globalLeaderboard.map((user, index) => (
                    <div
                      key={user.rank}
                      className="flex items-center gap-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        {getRankIcon(user.rank)}
                        <Avatar>
                          <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{user.name}</h3>
                          <Badge variant="outline">{user.level}</Badge>
                        </div>
                        <p className="text-sm text-gray-600">
                          {user.streak} días seguidos
                        </p>
                      </div>
                      
                      <div className="text-right">
                        <div className="font-bold text-lg">{user.points.toLocaleString()}</div>
                        <div className="text-sm text-gray-600">puntos</div>
                      </div>
                      
                      <div className="w-12 text-center">
                        {getChangeIndicator(user.change)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Weekly Challenge */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              Desafío Semanal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div className="text-4xl">🏆</div>
              <div>
                <h3 className="font-bold text-lg">Completa 5 lecciones esta semana</h3>
                <p className="text-gray-600">Gana 100 puntos extra y una insignia especial</p>
              </div>
              <div className="bg-gray-200 rounded-full h-3 max-w-xs mx-auto">
                <div className="bg-gradient-to-r from-primary to-accent h-3 rounded-full" style={{ width: '60%' }}></div>
              </div>
              <p className="text-sm text-gray-600">3 de 5 lecciones completadas</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}