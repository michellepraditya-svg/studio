'use client';
import { useEffect, useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { PageWrapper } from '@/components/PageWrapper';
import { getCompatibilityAnalysis } from './actions';
import { CompatibilityAnalysisOutput } from '@/ai/flows/generate-compatibility-analysis';
import { idols, placeholderImages, quizQuestions } from '@/lib/data';
import type { Idol } from '@/lib/data';
import Image from 'next/image';
import { ArrowLeft, Download, Heart, Share2, Zap, AlertTriangle, Sparkles, Loader2 } from 'lucide-react';
import { CompatibilityChart } from '@/components/CompatibilityChart';
import { Progress } from '@/components/ui/progress';

function LoadingState() {
  return (
    <PageWrapper className="items-center justify-center text-center">
      <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
      <h2 className="text-2xl font-bold font-headline mb-2">Analyzing your destiny...</h2>
      <p className="text-muted-foreground">Our PsychMatch Engine is calculating your compatibility.</p>
    </PageWrapper>
  );
}

export default function ResultsPage() {
  const router = useRouter();
  const params = useParams();
  const { idolId } = params;

  const [idol, setIdol] = useState<Idol | null>(null);
  const [analysis, setAnalysis] = useState<CompatibilityAnalysisOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const traitData = useMemo(() => {
    if (!analysis) return [];
    const seed = analysis.compatibilityScore;
    const base = analysis.compatibilityScore / 100;
    const traits = ["Extroversion", "Openness", "Agreeableness", "Conscientiousness", "Neuroticism"];
    return traits.map((trait, i) => {
      const userValue = (base + ((seed * (i+1)) % 100) / 500) * 100 % 100;
      const idolValue = (base + ((seed * (i+2)) % 100) / 500) * 100 % 100;
      const diff = Math.abs(userValue - idolValue);
      return {
        name: trait,
        user: Math.min(100, userValue),
        idol: Math.min(100, idolValue),
        match: diff < 25 ? 'High Match' : diff > 50 ? 'Mismatch' : null
      };
    });
  }, [analysis]);

  useEffect(() => {
    const foundIdol = idols.find((i) => i.id === idolId);
    if (!foundIdol) {
      router.push('/test');
      return;
    }
    setIdol(foundIdol);

    const answersStr = localStorage.getItem('quizAnswers');
    if (!answersStr) {
      setError('Quiz not completed. Please take the test first.');
      setLoading(false);
      return;
    }

    const answers = JSON.parse(answersStr);
    const userPersonalitySummary = quizQuestions
      .map(q => {
        const answer = answers[q.key];
        if (answer === undefined) return null;
        if (q.type === 'slider') {
          return `${q.question}: Leaning ${answer > 50 ? q.sliderLabels?.max : q.sliderLabels?.min} (${answer}/100)`;
        }
        const optionText = q.options?.find(o => o.value === answer)?.text;
        return `${q.question}: ${optionText}`;
      })
      .filter(Boolean)
      .join('. ');

    const runAnalysis = async () => {
      try {
        const result = await getCompatibilityAnalysis({
          userPersonality: userPersonalitySummary || "User did not answer questions.",
          idolName: foundIdol.name,
          idolPersonality: foundIdol.personality,
        });
        setAnalysis(result);
      } catch (e) {
        setError('Failed to generate compatibility analysis.');
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    runAnalysis();
  }, [idolId, router]);
  
  if (loading) return <LoadingState />;
  
  if (error || !analysis || !idol) {
    return (
      <PageWrapper className="items-center justify-center text-center p-4">
        <AlertTriangle className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold font-headline mb-2">An Error Occurred</h2>
        <p className="text-muted-foreground mb-4">{error || 'Could not load results.'}</p>
        <Button onClick={() => router.push('/test')}>Try Again</Button>
      </PageWrapper>
    );
  }

  const userImage = placeholderImages.find(p => p.id === 'user-avatar-results');
  const idolImage = placeholderImages.find(p => p.id === idol.imageId);

  return (
    <PageWrapper>
      <header className="sticky top-0 z-50 flex items-center justify-between p-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <Button variant="ghost" size="icon" onClick={() => router.back()}><ArrowLeft /></Button>
        <h1 className="font-headline text-base font-bold tracking-wide uppercase opacity-90">Compatibility</h1>
        <Button variant="ghost" size="icon"><Share2 /></Button>
      </header>

      <main className="flex-1 flex flex-col items-center px-5 pt-2 pb-32 overflow-y-auto no-scrollbar">
        <div className="relative flex items-center justify-center w-full mt-4 mb-6">
          <div className="absolute h-[2px] w-24 bg-gradient-to-r from-primary to-accent opacity-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
          <div className="relative z-10 flex gap-6">
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-full border-2 border-primary p-0.5 bg-background-dark shadow-[0_0_15px_rgba(127,19,236,0.4)]">
                {userImage && <Image src={userImage.imageUrl} alt="Your avatar" width={64} height={64} className="w-full h-full rounded-full object-cover" data-ai-hint={userImage.imageHint} />}
              </div>
              <span className="text-xs font-semibold text-primary tracking-wider font-headline">YOU</span>
            </div>
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-background-dark border border-white/10 shadow-lg absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <Heart size={14} className="text-white/80" />
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-full border-2 border-accent p-0.5 bg-background-dark shadow-[0_0_15px_rgba(45,212,191,0.4)]">
                {idolImage && <Image src={idolImage.imageUrl} alt={idol.name} width={64} height={64} className="w-full h-full rounded-full object-cover" data-ai-hint={idolImage.imageHint} />}
              </div>
              <span className="text-xs font-semibold text-accent tracking-wider font-headline">{idol.name.toUpperCase()}</span>
            </div>
          </div>
        </div>

        <div className="text-center mb-8">
          <h2 className="font-headline text-6xl font-bold text-white mb-1 tracking-tighter" style={{ textShadow: "0 0 20px hsl(var(--primary) / 0.5)" }}>{analysis.compatibilityScore}%</h2>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30">
            <Sparkles className="text-sm text-primary" />
            <span className="font-headline text-sm font-semibold text-primary uppercase tracking-wide">Soulmate Material</span>
          </div>
        </div>
        
        <div className="w-full relative aspect-square max-w-xs mb-8">
          <CompatibilityChart data={traitData} />
        </div>
        
        <div className="grid grid-cols-2 gap-4 w-full mb-8">
          <div className="bg-white/5 rounded-xl p-4 border border-white/5 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2 text-primary">
              <Zap className="text-xl" />
              <span className="font-headline text-xs font-bold uppercase tracking-wide">The Spark</span>
            </div>
            <p className="text-sm text-gray-300 leading-snug">{analysis.spark}</p>
          </div>
          <div className="bg-white/5 rounded-xl p-4 border border-white/5 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2 text-orange-400">
              <AlertTriangle className="text-xl" />
              <span className="font-headline text-xs font-bold uppercase tracking-wide">Friction</span>
            </div>
            <p className="text-sm text-gray-300 leading-snug">{analysis.friction}</p>
          </div>
        </div>
        
        <div className="w-full flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="font-headline text-lg font-bold text-white">Trait Breakdown</h3>
            <div className="flex gap-4 text-xs font-medium">
              <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-primary"></div><span className="text-gray-400">You</span></div>
              <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-accent"></div><span className="text-gray-400">Idol</span></div>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            {traitData.map(trait => (
              <div key={trait.name} className="group">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-300">{trait.name}</span>
                  {trait.match && <span className={`text-xs font-bold px-2 py-0.5 rounded ${trait.match === 'Mismatch' ? 'text-orange-400 bg-orange-400/10' : 'text-white bg-white/10'}`}>{trait.match}</span>}
                </div>
                <Progress value={trait.user} className="h-2 mb-1.5" indicatorClassName="bg-primary" />
                <Progress value={trait.idol} className="h-2" indicatorClassName="bg-accent" />
              </div>
            ))}
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 w-full max-w-md bg-gradient-to-t from-[#191022] via-[#191022] to-transparent pt-12 pb-6 px-5 z-40">
        <Button size="lg" className="w-full !h-14 rounded-xl shadow-lg shadow-primary/25">
          <span className="font-headline text-lg font-bold">Save Results</span><Download className="ml-2" />
        </Button>
        <p className="text-center text-xs text-gray-500 mt-3">Share your results to unlock more comparisons.</p>
      </div>
    </PageWrapper>
  );
}
