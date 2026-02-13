"use client"

import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Trophy, Medal, Crown, Star, TrendingUp, Users, Target } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export default function LeaderboardPage() {
  const topThree = [
    { rank: 2, name: 'Sonia V.', xp: '21,500', avatar: '2', color: 'bg-slate-300' },
    { rank: 1, name: 'Marco Polo', xp: '24,200', avatar: '3', color: 'bg-yellow-400' },
    { rank: 3, name: 'Elena G.', xp: '19,800', avatar: '4', color: 'bg-orange-400' },
  ];

  const others = [
    { rank: 4, name: 'You', xp: '14,250', level: 12, streak: 5, active: true },
    { rank: 5, name: 'Lucas T.', xp: '13,900', level: 11, streak: 12, active: false },
    { rank: 6, name: 'Sarah W.', xp: '12,400', level: 10, streak: 3, active: false },
    { rank: 7, name: 'Chris M.', xp: '11,100', level: 9, streak: 0, active: false },
    { rank: 8, name: 'Chris M.', xp: '11,100', level: 9, streak: 0, active: false },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-black tracking-tight text-primary flex items-center gap-3">
              Hall of Fame
              <Crown className="size-8 text-accent fill-accent animate-bounce" />
            </h1>
            <p className="text-muted-foreground text-lg">Compete with your peers and earn exclusive seasonal badges.</p>
          </div>
          <div className="flex gap-4">
            <Button className="bg-primary rounded-full px-6 font-bold shadow-lg shadow-primary/20">
              Share My Stats
            </Button>
            <Button variant="outline" className="rounded-full px-6 font-bold">
              Rules & Rewards
            </Button>
          </div>
        </header>

        {/* Podium */}
        <div className="grid grid-cols-3 items-end gap-2 md:gap-8 max-w-4xl mx-auto py-8">
          {/* Rank 2 */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <Avatar className="size-16 md:size-24 border-4 border-slate-300 ring-4 ring-slate-100 shadow-xl">
                <AvatarImage src={`https://picsum.photos/seed/${topThree[0].avatar}/100/100`} />
                <AvatarFallback>S</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-slate-300 text-slate-800 font-black size-8 rounded-full flex items-center justify-center border-4 border-white">2</div>
            </div>
            <div className="text-center">
              <p className="font-bold">{topThree[0].name}</p>
              <p className="text-xs font-black text-primary">{topThree[0].xp} XP</p>
            </div>
            <div className="w-full h-32 md:h-40 bg-slate-200 rounded-t-3xl shadow-inner flex items-center justify-center">
              <Medal className="size-10 text-slate-400 opacity-30" />
            </div>
          </div>

          {/* Rank 1 */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <Avatar className="size-24 md:size-32 border-4 border-yellow-400 ring-4 ring-yellow-100 shadow-2xl scale-110">
                <AvatarImage src={`https://picsum.photos/seed/${topThree[1].avatar}/120/120`} />
                <AvatarFallback>M</AvatarFallback>
              </Avatar>
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-yellow-500 animate-pulse">
                <Crown className="size-12 fill-yellow-400" />
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 font-black size-10 rounded-full flex items-center justify-center border-4 border-white">1</div>
            </div>
            <div className="text-center">
              <p className="font-bold text-lg">{topThree[1].name}</p>
              <p className="text-sm font-black text-primary">{topThree[1].xp} XP</p>
            </div>
            <div className="w-full h-48 md:h-64 bg-yellow-400 rounded-t-3xl shadow-xl flex items-center justify-center">
              <Medal className="size-16 text-yellow-600 opacity-30" />
            </div>
          </div>

          {/* Rank 3 */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <Avatar className="size-16 md:size-24 border-4 border-orange-400 ring-4 ring-orange-100 shadow-xl">
                <AvatarImage src={`https://picsum.photos/seed/${topThree[2].avatar}/100/100`} />
                <AvatarFallback>E</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-orange-400 text-orange-900 font-black size-8 rounded-full flex items-center justify-center border-4 border-white">3</div>
            </div>
            <div className="text-center">
              <p className="font-bold">{topThree[2].name}</p>
              <p className="text-xs font-black text-primary">{topThree[2].xp} XP</p>
            </div>
            <div className="w-full h-24 md:h-32 bg-orange-200 rounded-t-3xl shadow-inner flex items-center justify-center">
              <Medal className="size-8 text-orange-500 opacity-30" />
            </div>
          </div>
        </div>

        {/* Tabbed Board */}
        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="global" className="w-full">
            <div className="flex justify-between items-center mb-6">
              <TabsList className="bg-white p-1 rounded-full border h-12">
                <TabsTrigger value="global" className="rounded-full px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Global</TabsTrigger>
                <TabsTrigger value="class" className="rounded-full px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Class</TabsTrigger>
                <TabsTrigger value="guild" className="rounded-full px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Guild</TabsTrigger>
              </TabsList>
              
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" className="font-bold text-muted-foreground">This Week</Button>
                <Button variant="ghost" size="sm" className="font-bold text-primary">All Time</Button>
              </div>
            </div>

            <TabsContent value="global" className="space-y-4">
              {others.map((user) => (
                <Card key={user.rank} className={cn(
                  "border-none shadow-sm transition-all hover:translate-x-1",
                  user.active ? "bg-primary text-white shadow-primary/20 ring-2 ring-primary/30" : "bg-white"
                )}>
                  <CardContent className="p-4 flex items-center gap-6">
                    <span className={cn("text-lg font-black w-8 text-center", user.active ? "text-white" : "text-muted-foreground")}>{user.rank}</span>
                    <Avatar className="size-12 border-2 border-white/20">
                      <AvatarImage src={`https://picsum.photos/seed/${user.rank}/48/48`} />
                      <AvatarFallback>{user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="font-bold flex items-center gap-2">
                        {user.name}
                        {user.active && <Badge variant="secondary" className="bg-accent text-accent-foreground text-[8px] h-4">YOU</Badge>}
                      </div>
                      <p className={cn("text-xs", user.active ? "text-white/80" : "text-muted-foreground")}>Level {user.level} • {user.streak} Day Streak</p>
                    </div>
                    <div className="flex items-center gap-8">
                      <div className="text-right hidden sm:block">
                        <div className="flex items-center justify-end gap-1">
                          <Target className={cn("size-3", user.active ? "text-white" : "text-primary")} />
                          <p className="text-xs font-bold">92% Acc</p>
                        </div>
                        <p className={cn("text-[10px] opacity-60", user.active ? "text-white" : "text-muted-foreground")}>Mastery Rate</p>
                      </div>
                      <div className="text-right min-w-[80px]">
                        <p className={cn("text-xl font-black", user.active ? "text-white" : "text-primary")}>{user.xp}</p>
                        <p className={cn("text-[10px] font-bold uppercase tracking-widest", user.active ? "text-white/60" : "text-muted-foreground")}>Total XP</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              <div className="flex justify-center pt-8">
                <Button variant="ghost" className="font-bold text-muted-foreground">Load more rankings...</Button>
              </div>
            </TabsContent>
            
            <TabsContent value="class">
              <div className="py-20 text-center text-muted-foreground">
                <Users className="size-16 mx-auto mb-4 opacity-20" />
                <p>Join a class to see how you rank among your schoolmates.</p>
                <Button className="mt-4 bg-primary">Find Classes</Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </DashboardLayout>
  );
}
