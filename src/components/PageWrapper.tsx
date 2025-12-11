"use client";

import { cn } from "@/lib/utils";
import React from "react";

export function PageWrapper({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={cn("relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto shadow-2xl bg-background-light dark:bg-background-dark", className)}>
      {children}
    </div>
  );
}
