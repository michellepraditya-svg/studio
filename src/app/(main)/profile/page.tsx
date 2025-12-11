import { PageWrapper } from "@/components/PageWrapper";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { User, Shield, Bell, ChevronRight, Settings } from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
  return (
    <div className="flex flex-col w-full">
      <header className="sticky top-0 z-10 flex items-center p-4 justify-center border-b">
        <h2 className="font-headline text-lg font-bold">Profile</h2>
      </header>
      <div className="flex-1 flex flex-col p-4 gap-4">
        <div className="flex flex-col items-center gap-2 text-center p-6 bg-card rounded-xl">
          <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
            <User className="w-12 h-12 text-muted-foreground" />
          </div>
          <h3 className="font-headline text-xl font-bold mt-2">Guest User</h3>
          <p className="text-muted-foreground text-sm">Create an account to save your progress.</p>
          <Button className="mt-2">Sign Up</Button>
        </div>

        <div className="bg-card rounded-xl">
          <Link href="/settings" className="flex items-center p-4 hover:bg-muted/50 rounded-t-xl">
            <Settings className="mr-3 text-muted-foreground" />
            <span className="font-semibold">App Settings</span>
            <ChevronRight className="ml-auto text-muted-foreground" />
          </Link>
          <Separator />
          <div className="flex items-center p-4 hover:bg-muted/50">
            <Bell className="mr-3 text-muted-foreground" />
            <span className="font-semibold">Notifications</span>
            <ChevronRight className="ml-auto text-muted-foreground" />
          </div>
          <Separator />
          <div className="flex items-center p-4 hover:bg-muted/50 rounded-b-xl">
            <Shield className="mr-3 text-muted-foreground" />
            <span className="font-semibold">Privacy Policy</span>
            <ChevronRight className="ml-auto text-muted-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
}
