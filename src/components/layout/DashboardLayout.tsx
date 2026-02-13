
"use client"

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  BookOpen, 
  Trophy, 
  Users, 
  Brain, 
  Settings, 
  Bell, 
  Rocket, 
  Search,
  Zap,
  LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from '@/lib/utils';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { name: 'My Courses', icon: BookOpen, href: '/courses' },
    { name: 'AI Tutor', icon: Brain, href: '/ai-tutor' },
    { name: 'Leaderboard', icon: Trophy, href: '/leaderboard' },
    { name: 'Community', icon: Users, href: '/community' },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-white flex flex-col fixed inset-y-0 z-50">
        <div className="p-6">
          <Link href="/dashboard" className="flex items-center gap-2 text-primary font-bold text-2xl">
            <Rocket className="size-6" />
            EdJourney
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href === '/courses' && pathname.startsWith('/courses'));
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all group",
                  isActive 
                    ? "bg-primary text-white shadow-md shadow-primary/20" 
                    : "text-muted-foreground hover:bg-muted hover:text-primary"
                )}
              >
                <item.icon className={cn("size-5", isActive ? "text-white" : "text-muted-foreground group-hover:text-primary")} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mt-auto">
          <div className="bg-primary/5 rounded-2xl p-4 space-y-4 border border-primary/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-primary uppercase tracking-wider">Level 12 Explorer</span>
              <Badge variant="secondary" className="bg-accent text-accent-foreground">PRO</Badge>
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">850 / 1000 XP</span>
                <span className="font-bold text-primary">85%</span>
              </div>
              <Progress value={85} className="h-2 bg-primary/10" />
            </div>
            <Button size="sm" className="w-full bg-primary text-white text-xs font-bold rounded-full" asChild>
              <Link href="/profile">View Stats</Link>
            </Button>
          </div>
        </div>

        <div className="p-4 border-t">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center gap-3 cursor-pointer hover:bg-muted p-2 rounded-xl transition-colors">
                <Avatar className="size-10 border-2 border-primary/10">
                  <AvatarImage src="https://picsum.photos/seed/user1/40/40" />
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-bold truncate">Alex Lerner</p>
                  <p className="text-xs text-muted-foreground truncate">alex@journey.edu</p>
                </div>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 rounded-xl p-2">
              <DropdownMenuLabel className="font-bold">My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild className="rounded-lg cursor-pointer">
                <Link href="/profile" className="flex items-center gap-2">
                  <Users className="size-4" /> Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="rounded-lg cursor-pointer">
                <Link href="/dashboard" className="flex items-center gap-2">
                  <LayoutDashboard className="size-4" /> Dashboard
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="rounded-lg cursor-pointer">
                <Link href="/settings" className="flex items-center gap-2">
                  <Settings className="size-4" /> Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="rounded-lg cursor-pointer text-destructive focus:text-destructive">
                <LogOut className="size-4" /> Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 min-h-screen flex flex-col">
        {/* Top Header */}
        <header className="h-16 border-b bg-white/80 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-4 bg-muted/50 rounded-full px-4 py-1.5 w-full max-w-md border">
            <Search className="size-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search courses, topics, buddies..." 
              className="bg-transparent border-none outline-none text-sm w-full"
            />
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
              <Zap className="size-4 text-accent fill-accent" />
              <span className="text-sm font-bold text-accent-foreground">5 Day Streak</span>
            </div>
            <Button variant="ghost" size="icon" className="relative text-muted-foreground">
              <Bell className="size-5" />
              <span className="absolute top-2 right-2 size-2 bg-destructive rounded-full border-2 border-white" />
            </Button>
            <div className="h-6 w-px bg-border" />
            <Button size="sm" className="bg-primary rounded-full px-6">
              Invite Buddy
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
