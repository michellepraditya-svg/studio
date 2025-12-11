'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { idols, placeholderImages } from '@/lib/data';
import type { Idol, QuizQuestion } from '@/lib/data';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { PageWrapper } from '@/components/PageWrapper';
import { getQuizQuestions } from './actions';

function QuizLoadingState() {
  return (
    <PageWrapper className="items-center justify-center text-center">
      <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
      <h2 className="text-2xl font-bold font-headline mb-2">Creating your custom quiz...</h2>
      <p className="text-muted-foreground">Tailoring questions just for you and your idol.</p>
    </PageWrapper>
  );
}

export default function QuizPage() {
  const router = useRouter();
  const params = useParams();
  const { idolId } = params;

  const [idol, setIdol] = useState<Idol | null>(null);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [loadingQuestions, setLoadingQuestions] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  
  useEffect(() => {
    const foundIdol = idols.find((i) => i.id === idolId);
    if (foundIdol) {
      setIdol(foundIdol);
    } else {
      router.push('/test');
    }
  }, [idolId, router]);

  const fetchQuestions = useCallback(async (selectedIdol: Idol) => {
    setLoadingQuestions(true);
    try {
      const result = await getQuizQuestions({
        idolName: selectedIdol.name,
        idolGroup: selectedIdol.group,
        idolPersonality: selectedIdol.personality,
      });
      if (result && result.questions) {
        setQuizQuestions(result.questions);
      }
    } catch (error) {
      console.error("Failed to fetch quiz questions", error);
      // Fallback to static questions or show an error
    } finally {
      setLoadingQuestions(false);
    }
  }, []);

  useEffect(() => {
    if (idol) {
      fetchQuestions(idol);
    }
  }, [idol, fetchQuestions]);

  useEffect(() => {
    const savedAnswers = localStorage.getItem('quizAnswers');
    if (savedAnswers) {
      setAnswers(JSON.parse(savedAnswers));
    }
  }, []);

  const handleAnswerChange = (key: string, value: any) => {
    const newAnswers = { ...answers, [key]: value };
    setAnswers(newAnswers);
    localStorage.setItem('quizAnswers', JSON.stringify(newAnswers));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      router.push(`/results/${idolId}`);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    } else {
      router.push('/test');
    }
  };

  if (!idol || loadingQuestions) {
    return <QuizLoadingState />;
  }
  
  const currentQuestion = quizQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
  const idolImage = placeholderImages.find(p => p.id === idol?.imageId);

  if (!currentQuestion) {
      // Could show an error state here
      return <QuizLoadingState />;
  }

  return (
    <PageWrapper>
      <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
        <Button variant="ghost" size="icon" onClick={prevQuestion}>
          <ArrowLeft />
        </Button>
        <h1 className="font-headline text-base font-bold leading-tight tracking-wide uppercase text-center flex-1">Compatibility Test</h1>
        <div className="size-10 shrink-0 relative">
          {idolImage && <Image alt={idol.name} src={idolImage.imageUrl} width={40} height={40} className="h-full w-full rounded-full object-cover border-2 border-primary" data-ai-hint={idolImage.imageHint} />}
          <div className="absolute bottom-0 right-0 size-2.5 rounded-full bg-green-500 border-2 border-background-dark"></div>
        </div>
      </header>
      
      <div className="flex flex-col gap-2 px-6 pt-6 pb-2">
        <div className="flex items-end justify-between">
          <p className="font-headline text-primary font-bold text-sm uppercase tracking-wider">Question {currentQuestionIndex + 1} of {quizQuestions.length}</p>
          <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{Math.round(progress)}% Completed</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <main className="flex-1 flex flex-col gap-8 p-6">
        <section>
          <h2 className="font-headline text-2xl font-bold leading-tight mb-6 text-slate-900 dark:text-white">
            {currentQuestion.question}
          </h2>
          {currentQuestion.type === 'multiple-choice' && currentQuestion.options && (
            <RadioGroup
              value={answers[currentQuestion.key]}
              onValueChange={(value) => handleAnswerChange(currentQuestion.key, value)}
              className="flex flex-col gap-3"
            >
              {currentQuestion.options.map(option => (
                <Label key={option.value} className={cn(
                  "group relative flex items-center justify-between rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-4 cursor-pointer transition-all hover:border-primary/50 hover:bg-primary/5 has-[:checked]:border-primary has-[:checked]:bg-primary/10 has-[:checked]:shadow-[0_0_0_1px_theme(colors.primary)]",
                  "font-medium text-sm leading-normal text-slate-700 dark:text-gray-200 has-[:checked]:text-primary has-[:checked]:font-semibold"
                )}>
                  <span>{option.text}</span>
                  <RadioGroupItem value={option.value} id={`${currentQuestion.key}-${option.value}`} className="h-5 w-5" />
                </Label>
              ))}
            </RadioGroup>
          )}

          {currentQuestion.type === 'slider' && currentQuestion.sliderLabels && (
            <div className="relative w-full pt-4 pb-2">
              <Slider
                value={[answers[currentQuestion.key] || 50]}
                onValueChange={([value]) => handleAnswerChange(currentQuestion.key, value)}
                max={100}
                step={1}
              />
              <div className="flex justify-between w-full mt-2">
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{currentQuestion.sliderLabels.min}</span>
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{currentQuestion.sliderLabels.max}</span>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="sticky bottom-0 z-50 p-4 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-lg border-t border-gray-200 dark:border-white/5">
        <div className="flex gap-4">
          <Button variant="outline" onClick={prevQuestion} className="flex-1 h-12 rounded-xl">Previous</Button>
          <Button onClick={nextQuestion} className="flex-1 h-12 rounded-xl shadow-lg shadow-primary/30">
            {currentQuestionIndex === quizQuestions.length - 1 ? 'See Results' : 'Next Question'}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </footer>
    </PageWrapper>
  );
}