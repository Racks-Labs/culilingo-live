'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useRouter } from 'next/navigation';
import { Play, Pause, RotateCcw, BookOpen, Volume2, ChevronLeft, CheckCircle, XCircle, ArrowRight } from 'lucide-react';

const sampleLesson = {
  id: 1,
  title: 'Reservando un hotel',
  description: 'Aprende frases útiles para hacer reservaciones hoteleras',
  category: 'travel',
  level: 'A2',
  videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  subtitles: [
    { start: 0, end: 3, text: 'Good morning, I\'d like to make a reservation.' },
    { start: 4, end: 7, text: 'Certainly! For which dates?' },
    { start: 8, end: 12, text: 'I need a room from March 15th to March 18th.' }
  ],
  questions: [
    {
      id: 1,
      question: '¿Qué significa "reservation" en español?',
      options: [
        { id: 'a', text: 'Reservación', correct: true },
        { id: 'b', text: 'Habitación', correct: false },
        { id: 'c', text: 'Recepción', correct: false },
        { id: 'd', text: 'Registro', correct: false }
      ],
      explanation: '"Reservation" significa reservación o reserva en español. Es el acto de apartar o guardar algo con anticipación.'
    },
    {
      id: 2,
      question: '¿Cuál es la frase correcta para preguntar por fechas disponibles?',
      options: [
        { id: 'a', text: 'What time is it?', correct: false },
        { id: 'b', text: 'For which dates?', correct: true },
        { id: 'c', text: 'How much is it?', correct: false },
        { id: 'd', text: 'Where is the room?', correct: false }
      ],
      explanation: '"For which dates?" es la forma correcta de preguntar por las fechas en un contexto de reservación.'
    },
    {
      id: 3,
      question: '¿Cómo se dice "necesito una habitación" en inglés?',
      options: [
        { id: 'a', text: 'I want a hotel', correct: false },
        { id: 'b', text: 'I need a room', correct: true },
        { id: 'c', text: 'I like rooms', correct: false },
        { id: 'd', text: 'I have a room', correct: false }
      ],
      explanation: '"I need a room" es la traducción correcta de "necesito una habitación".'
    }
  ]
};

export default function LessonPage({ params }: { params: { id: string } }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const videoRef = useRef<HTMLVideoElement>(null);
  const router = useRouter();

  const currentQuestion = sampleLesson.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === sampleLesson.questions.length - 1;
  const progress = ((currentQuestionIndex + (showExplanation ? 1 : 0)) / sampleLesson.questions.length) * 100;

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  const handleRewind = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 10);
    }
  };

  const handleAnswerSelect = (optionId: string) => {
    if (showExplanation) return;
    setSelectedAnswer(optionId);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return;
    
    const isCorrect = currentQuestion.options.find(opt => opt.id === selectedAnswer)?.correct;
    if (isCorrect) {
      setScore(score + 10);
    }
    
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      // Complete lesson
      router.push('/lessons');
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const getAnswerStatus = (optionId: string) => {
    if (!showExplanation) return '';
    
    const option = currentQuestion.options.find(opt => opt.id === optionId);
    const isSelected = selectedAnswer === optionId;
    
    if (option?.correct) return 'correct';
    if (isSelected && !option?.correct) return 'incorrect';
    return '';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => router.back()}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <div className="flex-1">
              <h1 className="text-xl font-bold text-gray-900">{sampleLesson.title}</h1>
              <div className="flex items-center gap-3 mt-1">
                <Badge variant="secondary">{sampleLesson.category}</Badge>
                <Badge variant="outline">{sampleLesson.level}</Badge>
                <span className="text-sm text-gray-600">Puntos: {score}</span>
              </div>
            </div>
          </div>
          
          <div className="mt-4">
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between mt-1 text-sm text-gray-600">
              <span>Pregunta {currentQuestionIndex + 1} de {sampleLesson.questions.length}</span>
              <span>{Math.round(progress)}% completado</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Video Player */}
          <Card>
            <CardContent className="p-0">
              <div className="relative aspect-video bg-black rounded-t-lg overflow-hidden">
                <video
                  ref={videoRef}
                  className="w-full h-full"
                  src={sampleLesson.videoUrl}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                >
                  <track kind="captions" src="/subtitles.vtt" srcLang="en" label="English" />
                </video>
                
                {/* Video Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <div className="text-white text-center mb-3">
                    "Good morning, I'd like to make a reservation."
                  </div>
                </div>
              </div>
              
              {/* Video Controls */}
              <div className="p-4 bg-white">
                <div className="flex items-center gap-4 mb-4">
                  <Button size="sm" onClick={handlePlayPause}>
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </Button>
                  <Button size="sm" variant="outline" onClick={handleRewind}>
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <BookOpen className="w-4 h-4 mr-1" />
                    Glosario
                  </Button>
                  <Button size="sm" variant="outline">
                    <Volume2 className="w-4 h-4" />
                  </Button>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Velocidad:</span>
                  {[0.5, 0.75, 1, 1.25, 1.5].map(speed => (
                    <Button
                      key={speed}
                      size="sm"
                      variant={playbackSpeed === speed ? "default" : "outline"}
                      onClick={() => handleSpeedChange(speed)}
                    >
                      {speed}x
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Question Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {currentQuestionIndex + 1}
                </span>
                Pregunta {currentQuestionIndex + 1}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">{currentQuestion.question}</h3>
                
                <div className="space-y-3">
                  {currentQuestion.options.map((option) => {
                    const status = getAnswerStatus(option.id);
                    return (
                      <button
                        key={option.id}
                        onClick={() => handleAnswerSelect(option.id)}
                        disabled={showExplanation}
                        className={`w-full p-4 text-left border-2 rounded-lg transition-all ${
                          selectedAnswer === option.id
                            ? 'border-primary bg-primary/5'
                            : 'border-gray-200 hover:border-gray-300'
                        } ${
                          status === 'correct' ? 'border-green-500 bg-green-50' :
                          status === 'incorrect' ? 'border-red-500 bg-red-50' : ''
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-sm font-medium">
                            {option.id.toUpperCase()}
                          </span>
                          <span>{option.text}</span>
                          {status === 'correct' && <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />}
                          {status === 'incorrect' && <XCircle className="w-5 h-5 text-red-500 ml-auto" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {showExplanation && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg animate-slide-up">
                  <h4 className="font-semibold text-blue-900 mb-2">Explicación:</h4>
                  <p className="text-blue-800">{currentQuestion.explanation}</p>
                </div>
              )}

              <div className="pt-4">
                {!showExplanation ? (
                  <Button
                    className="w-full btn-gradient"
                    onClick={handleSubmitAnswer}
                    disabled={!selectedAnswer}
                  >
                    Verificar respuesta
                  </Button>
                ) : (
                  <Button
                    className="w-full btn-gradient"
                    onClick={handleNextQuestion}
                  >
                    {isLastQuestion ? 'Completar lección' : 'Siguiente pregunta'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}