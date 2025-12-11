"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, User, TestTubeDiagonal } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", icon: TestTubeDiagonal, label: "Test" },
  { href: "/matches", icon: Heart, label: "Matches" },
  { href: "/profile", icon: User, label: "Profile" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 max-w-md mx-auto bg-white/80 dark:bg-[#120b18]/90 backdrop-blur-lg border-t border-gray-200 dark:border-white/5">
      <div className="flex items-center justify-around px-2 py-3 pb-5">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href === "/" && pathname.startsWith("/test"));
          return (
            <Link href={item.href} key={item.href} className={cn(
              "flex flex-col items-center justify-center gap-1 w-16 transition-colors",
              isActive ? "text-primary" : "text-gray-400 hover:text-primary"
            )}>
              <item.icon className="text-2xl" style={{ fill: isActive ? "currentColor" : "none" }} />
              <span className="text-[10px] font-medium font-headline">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
