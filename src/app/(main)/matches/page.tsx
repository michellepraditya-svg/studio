import { PageWrapper } from "@/components/PageWrapper";
import { Heart } from "lucide-react";

export default function MatchesPage() {
  return (
    <div className="flex flex-col w-full">
      <header className="sticky top-0 z-10 flex items-center p-4 justify-center border-b">
        <h2 className="font-headline text-lg font-bold">My Matches</h2>
      </header>
      <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
        <Heart className="w-16 h-16 text-muted-foreground/50 mb-4" />
        <h3 className="font-headline text-xl font-bold">No Matches Yet</h3>
        <p className="text-muted-foreground max-w-xs">
          Your saved compatibility results will appear here. Start a new test to find your soulmate!
        </p>
      </div>
    </div>
  );
}
