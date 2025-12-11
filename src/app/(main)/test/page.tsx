import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Flame, Search, SlidersHorizontal, ChevronRight, Heart } from "lucide-react";
import { idols, placeholderImages } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const mbtiColors: { [key: string]: string } = {
  INTJ: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300",
  INTP: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300",
  ENTJ: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-300",
  ENTP: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-300",
  INFJ: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300",
  INFP: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300",
  ENFJ: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-300",
  ENFP: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-300",
  ISTJ: "bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-300",
  ISFJ: "bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-300",
  ESTJ: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300",
  ESFJ: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300",
  ISTP: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300",
  ISFP: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300",
  ESTP: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-300",
  ESFP: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-300",
};


export default function IdolSelectionPage() {
  const trendingIdols = idols.slice(0, 5);
  const filterChips = ["All", "Boy Groups", "Girl Groups", "Soloists", "Introverts"];

  return (
    <div className="flex flex-col w-full">
      <header className="sticky top-0 z-50 w-full bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-white/5 pb-2 transition-all duration-300">
        <div className="flex items-center p-4 justify-between">
          <div className="w-10"></div>
          <h2 className="font-headline text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Choose your Idol</h2>
          <div className="flex w-10 items-center justify-end">
            <Button variant="link" className="text-primary p-0 h-auto">Skip</Button>
          </div>
        </div>
        <div className="px-4 pb-2">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <Input placeholder="Search for your bias..." className="pl-11 pr-11 h-12 rounded-2xl bg-white dark:bg-surface-dark shadow-sm ring-1 ring-black/5 dark:ring-white/10 focus-visible:ring-2 focus-visible:ring-primary transition-all" />
            <SlidersHorizontal className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          </div>
        </div>
      </header>

      <div className="pt-6 pb-2">
        <h3 className="px-4 text-lg font-bold tracking-tight mb-4 flex items-center gap-2 font-headline">
          <Flame className="text-primary" fill="currentColor" />
          Trending Now
        </h3>
        <div className="flex w-full overflow-x-auto no-scrollbar px-4 pb-4 snap-x">
          <div className="flex flex-row gap-5">
            {trendingIdols.map((idol, index) => {
              const image = placeholderImages.find(p => p.id === idol.imageId);
              return (
                <Link href={`/quiz/${idol.id}`} key={idol.id} className="flex flex-col items-center gap-2 w-[72px] shrink-0 snap-start group cursor-pointer">
                  <div className="relative w-[72px] h-[72px]">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-purple-400 p-[2px]">
                      <div className="w-full h-full rounded-full border-2 border-background-light dark:border-background-dark bg-gray-200 dark:bg-gray-800 overflow-hidden">
                        {image && <Image src={image.imageUrl} alt={image.description} width={72} height={72} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-ai-hint={image.imageHint} />}
                      </div>
                    </div>
                    {index === 0 && <div className="absolute -bottom-1 -right-1 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-background-dark">#1</div>}
                  </div>
                  <p className="text-xs font-medium text-center truncate w-full">{idol.name}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="sticky top-[138px] z-40 bg-background-light/95 dark:bg-background-dark/95 py-2 backdrop-blur-sm">
        <div className="flex gap-3 px-4 overflow-x-auto no-scrollbar">
          {filterChips.map((chip, index) => (
            <Button key={chip} variant={index === 0 ? 'default' : 'secondary'} className={`h-9 shrink-0 px-5 rounded-full transition-transform active:scale-95 ${index === 0 ? 'shadow-lg shadow-primary/25' : ''}`}>
              <p className="text-sm font-semibold">{chip}</p>
            </Button>
          ))}
        </div>
      </div>

      <div className="px-4 mt-2">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold tracking-tight font-headline">All Idols</h3>
          <Button variant="link" className="text-xs font-medium text-primary uppercase tracking-wider p-0 h-auto">Sort by</Button>
        </div>
        <div className="flex flex-col gap-3">
          {idols.map((idol) => {
            const image = placeholderImages.find(p => p.id === idol.imageId);
            const mbtiColor = mbtiColors[idol.mbti] || "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300";
            return (
              <Link href={`/quiz/${idol.id}`} key={idol.id} className="group flex items-center p-3 rounded-2xl bg-white dark:bg-surface-dark hover:bg-gray-50 dark:hover:bg-surface-dark/80 border border-transparent dark:border-white/5 transition-all active:scale-[0.99] cursor-pointer shadow-sm">
                <div className="relative shrink-0 mr-4">
                  <div className="h-14 w-14 rounded-2xl bg-gray-200 shadow-inner overflow-hidden">
                    {image && <Image src={image.imageUrl} alt={image.description} width={56} height={56} className="object-cover" data-ai-hint={image.imageHint} />}
                  </div>
                  <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white dark:bg-surface-dark shadow text-[10px]"><Heart size={10} className="text-primary" fill="currentColor"/></div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h4 className="font-bold text-base truncate font-headline">{idol.name}</h4>
                    <Badge variant="outline" className={`text-[10px] font-bold !border-none ${mbtiColor}`}>{idol.mbti}</Badge>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{idol.group} • {idol.role}</p>
                </div>
                <div className="text-gray-400 group-hover:text-primary transition-colors">
                  <ChevronRight />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  );
}
