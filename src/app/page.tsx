import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, BrainCircuit } from 'lucide-react';
import { placeholderImages } from '@/lib/data';

const welcomeHeroImage = placeholderImages.find(p => p.id === 'welcome-hero');
const avatar1 = placeholderImages.find(p => p.id === 'avatar1');
const avatar2 = placeholderImages.find(p => p.id === 'avatar2');
const avatar3 = placeholderImages.find(p => p.id === 'avatar3');

export default function WelcomePage() {
  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden max-w-md mx-auto shadow-2xl bg-background-light dark:bg-background-dark">
      <div className="absolute top-0 left-0 w-full h-2/3 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none z-0"></div>
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-[80px] pointer-events-none z-0"></div>
      
      <div className="flex-1 overflow-y-auto no-scrollbar relative z-10 flex flex-col">
        <div className="relative w-full h-[55vh] min-h-[400px]">
          {welcomeHeroImage && (
            <Image
              src={welcomeHeroImage.imageUrl}
              alt={welcomeHeroImage.description}
              fill
              className="object-cover"
              data-ai-hint={welcomeHeroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background-light via-transparent to-transparent dark:from-background-dark dark:via-background-dark/20 dark:to-transparent"></div>
          <div className="absolute top-4 right-4 flex gap-2 opacity-80">
            <div className="w-12 h-16 rounded-lg bg-primary/30 backdrop-blur-md border border-white/10 shadow-lg rotate-12 transform translate-y-4"></div>
            <div className="w-12 h-16 rounded-lg bg-white/10 backdrop-blur-md border border-white/10 shadow-lg -rotate-6"></div>
          </div>
        </div>
        
        <div className="px-6 flex flex-col items-center -mt-12 relative z-20">
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl border border-primary/20 shadow-lg">
            <BrainCircuit className="text-primary text-xl" />
            <span className="text-xs font-bold text-primary tracking-widest uppercase font-headline">PsychMatch Engine</span>
          </div>
          
          <h1 className="font-headline text-slate-900 dark:text-white tracking-tight text-[40px] font-bold leading-[1.1] text-center mb-4">
            Unlock Your <br/>
            <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">Fan Destiny</span>
          </h1>
          
          <p className="text-slate-600 dark:text-slate-300 text-lg font-normal leading-relaxed text-center max-w-[320px] mb-8">
            Discover which idol's personality aligns perfectly with yours based on advanced psychological archetypes.
          </p>
          
          <div className="w-full bg-white/5 dark:bg-white/5 rounded-2xl p-4 flex flex-col items-center justify-center border border-slate-200/50 dark:border-white/10 backdrop-blur-sm">
            <div className="flex items-center justify-center -space-x-4 mb-3">
              {[avatar1, avatar2, avatar3].map((avatar, index) => (
                avatar && <div key={avatar.id} className={`overflow-hidden w-12 h-12 rounded-full border-[3px] border-background-light dark:border-background-dark ring-2 ring-primary/20 relative z-${index * 10}`}>
                  <Image src={avatar.imageUrl} alt={avatar.description} width={48} height={48} className="object-cover" data-ai-hint={avatar.imageHint} />
                </div>
              ))}
              <div className="w-12 h-12 rounded-full border-[3px] border-background-light dark:border-background-dark bg-primary flex items-center justify-center relative z-30 shadow-lg">
                <span className="text-white text-xs font-bold leading-none">10k+</span>
              </div>
            </div>
            <p className="text-primary text-sm font-medium leading-normal text-center">
              Successful matches found today
            </p>
          </div>
        </div>
        <div className="h-8 shrink-0"></div>
      </div>

      <div className="p-6 pb-8 z-30 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-lg border-t border-slate-200 dark:border-white/5">
        <Button asChild size="lg" className="w-full group !h-auto !py-4 !px-6 !rounded-xl !text-lg !font-bold !tracking-wide shadow-[0_8px_30px_rgb(127,19,236,0.4)]">
          <Link href="/test">
            <span className="font-headline">Start Compatibility Test</span>
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
        <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-4 font-medium">
          Takes 2 minutes • No sign-up required
        </p>
      </div>
    </div>
  );
}
