import { PageWrapper } from "@/components/PageWrapper";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function SettingsPage() {
  return (
    <PageWrapper>
      <header className="sticky top-0 z-50 flex items-center px-4 py-3 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/profile">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="font-headline text-lg font-bold text-center flex-1">Settings</h1>
        <div className="w-10"></div>
      </header>
      <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
        <h3 className="font-headline text-xl font-bold">App Settings</h3>
        <p className="text-muted-foreground">Manage your preferences here.</p>
      </div>
    </PageWrapper>
  );
}
