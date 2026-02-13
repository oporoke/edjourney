"use client"

import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { MessageSquare, Users, Trophy, Search, Plus, Filter } from 'lucide-react';

export default function CommunityPage() {
  const activeGuilds = [
    { name: 'Calc Wizards', members: 124, active: true, badge: 'Math Master' },
    { name: 'Quantum Quests', members: 89, active: false, badge: 'Physicist' },
    { name: 'Silk Road Explorers', members: 56, active: true, badge: 'Historian' },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-black tracking-tight">Explorer Community</h1>
            <p className="text-muted-foreground text-lg">Join study guilds and collaborate with fellow adventurers.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 rounded-full font-bold gap-2">
            <Plus className="size-4" /> Create Study Guild
          </Button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1 space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input placeholder="Search guilds..." className="pl-10 rounded-full" />
            </div>
            
            <Card className="border-none shadow-sm rounded-2xl">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">My Guilds</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeGuilds.filter(g => g.active).map((guild, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 hover:bg-muted rounded-xl cursor-pointer transition-colors">
                    <div className="bg-primary/10 size-10 rounded-lg flex items-center justify-center text-primary">
                      <Users className="size-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">{guild.name}</p>
                      <p className="text-[10px] text-muted-foreground">{guild.members} Explorers</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="bg-accent/10 p-6 rounded-2xl border border-accent/20 text-center space-y-3">
              <Trophy className="size-8 text-accent mx-auto" />
              <p className="text-sm font-bold">Guild Challenge Live!</p>
              <p className="text-xs text-muted-foreground">Join 'Calc Wizards' to help them reach #1 this week.</p>
              <Button size="sm" variant="secondary" className="w-full rounded-full bg-white">View Challenge</Button>
            </div>
          </div>

          {/* Feed/Discussions */}
          <div className="lg:col-span-3 space-y-6">
            <div className="flex gap-4">
              <Button variant="outline" className="rounded-full bg-white border-primary text-primary font-bold">Latest Posts</Button>
              <Button variant="ghost" className="rounded-full text-muted-foreground font-bold">Popular Discussions</Button>
            </div>

            {[1, 2, 3].map(i => (
              <Card key={i} className="border-none shadow-sm rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                  <Avatar>
                    <AvatarImage src={`https://picsum.photos/seed/${i + 10}/40/40`} />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-bold">Explorer_{i}29</p>
                      <Badge variant="outline" className="text-[10px] uppercase">Level {10 + i}</Badge>
                      <span className="text-xs text-muted-foreground ml-auto">2h ago</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Calculus Adventures • Module 2</p>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <h3 className="text-lg font-bold">Anyone else struggling with the Integration by Parts quest?</h3>
                  <p className="text-slate-600 leading-relaxed">
                    I've been trying to solve the problem involving transcendental functions for hours. The AI tutor gave a great explanation, but I still can't get the correct XP reward. Any tips from fellow wizards?
                  </p>
                  <div className="flex items-center gap-6 pt-4 border-t">
                    <button className="flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-primary transition-colors">
                      <MessageSquare className="size-4" /> 12 Replies
                    </button>
                    <button className="flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-accent transition-colors">
                      <Trophy className="size-4" /> Helpful (24)
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
