'use client';

import { useState, useEffect } from 'react';
import { PageWrapper } from "@/components/PageWrapper";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { User, Shield, Bell, ChevronRight, Settings, Edit2 } from "lucide-react";
import Link from "next/link";
import { Input } from '@/components/ui/input';

export default function ProfilePage() {
  const [name, setName] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const storedName = localStorage.getItem('userName');
    if (storedName) {
      setName(storedName);
    } else {
      setName('K-Pop Fan');
    }
  }, []);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleSaveName = () => {
    localStorage.setItem('userName', name);
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  }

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
          <div className="relative group mt-2">
            {isEditing ? (
              <Input 
                type="text" 
                value={name} 
                onChange={handleNameChange} 
                onBlur={handleSaveName}
                onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                className="text-center font-headline text-xl font-bold bg-transparent border-primary"
                autoFocus
              />
            ) : (
              <div className="flex items-center gap-2">
                <h3 className="font-headline text-xl font-bold">{name}</h3>
                <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100" onClick={handleEdit}>
                  <Edit2 className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
          <p className="text-muted-foreground text-sm">Your profile is ready!</p>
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