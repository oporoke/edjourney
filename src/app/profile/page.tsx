"use client"

import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Award, 
  Zap, 
  Target, 
  Users, 
  Calendar, 
  Star, 
  Settings, 
  Share2,
  Medal,
  Flame,
  Brain
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ProfilePage() {
  const stats = [
    { label: 'Total XP', value: '14,250', icon: Star, color: 'text-yellow-500' },
    { label: 'Courses Done', value: '12', icon: Target, color: 'text-primary' },
    { label: 'Day Streak', value: '5', icon: Flame, color: 'text-orange-500' },
    { label: 'AI Sessions', value: '28', icon: Brain, color: 'text-purple-500' },
  ];

  const badges = [
    { name: 'Early Bird', icon: Award, color: 'bg-blue-100 text-blue-600', earned: 'Oct 12, 2023' },
    { name: 'Limit Breaker', icon: Medal, color: 'bg-yellow-100 text-yellow-600', earned: 'Nov 05, 2023' },
    { name: 'Community Hero', icon: Users, color: 'bg-green-100 text-green-600', earned: 'Jan 20, 2024' },
    { name: 'Streak Master', icon: Zap, color: 'bg-orange-100 text-orange-600', earned: 'Recent' },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Profile Header */}
        <section className="bg-white rounded-3xl p-10 border shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <div className="relative">
              <Avatar className="size-32 border-4 border-white shadow-xl">
                <AvatarImage src="https://picsum.photos/seed/user1/128/128" />
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-2 -right-2 bg-accent text-accent-foreground p-2 rounded-xl shadow-lg border-2 border-white">
                <Award className="size-6" />
              </div>
            </div>
            
            <div className="flex-1 text-center md:text-left space-y-4">
              <div className="space-y-1">
                <h1 className="text-3xl font-black">Alex Lerner</h1>
                <p className="text-muted-foreground font-medium">Level 12 Scholar • Joined October 2023</p>
              </div>
              <p className="text-sm max-w-lg leading-relaxed">
                Passionate learner exploring the intersections of mathematics and physics. Currently on a quest to master Advanced Calculus and Quantum Mechanics.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-2">
                <Button className="rounded-full gap-2 font-bold px-6">
                  <Settings className="size-4" /> Edit Profile
                </Button>
                <Button variant="outline" className="rounded-full gap-2 font-bold px-6">
                  <Share2 className="size-4" /> Share Progress
                </Button>
              </div>
            </div>

            <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10 text-center min-w-[180px]">
              <p className="text-xs uppercase font-black text-primary/60 tracking-widest mb-1">Current Goal</p>
              <p className="text-lg font-bold">Master Integral Calculus</p>
              <div className="mt-4 space-y-1">
                <div className="flex justify-between text-[10px] font-bold">
                  <span>Progress</span>
                  <span>72%</span>
                </div>
                <Progress value={72} className="h-1.5" />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <Card key={i} className="border-none shadow-sm hover:translate-y-1 transition-all">
              <CardContent className="p-6 text-center space-y-2">
                <div className={cn("mx-auto size-10 rounded-xl bg-muted flex items-center justify-center mb-2", stat.color)}>
                  <stat.icon className="size-5" />
                </div>
                <p className="text-2xl font-black">{stat.value}</p>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Achievements */}
          <Card className="lg:col-span-2 border-none shadow-sm overflow-hidden">
            <CardHeader className="bg-muted/30 border-b">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Award className="size-5 text-primary" />
                Achievements Unlocked
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {badges.map((badge, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-2xl border bg-white hover:border-primary transition-all group">
                    <div className={cn("size-12 rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12", badge.color)}>
                      <badge.icon className="size-6" />
                    </div>
                    <div>
                      <h4 className="font-bold">{badge.name}</h4>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold">Earned: {badge.earned}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="link" className="w-full mt-6 text-primary font-bold">
                View all 42 achievements
              </Button>
            </CardContent>
          </Card>

          {/* Activity Timeline */}
          <Card className="border-none shadow-sm overflow-hidden">
            <CardHeader className="bg-muted/30 border-b">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Calendar className="size-5 text-primary" />
                Recent Journey
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-8 relative">
                <div className="absolute left-3.5 top-2 bottom-2 w-0.5 bg-muted" />
                {[
                  { title: 'Completed Lesson', detail: 'Derivatives of Trig Functions', time: '2h ago' },
                  { title: 'Earned Badge', detail: 'Calculation King', time: 'Yesterday' },
                  { title: 'Level Up!', detail: 'Reached Scholar Level 12', time: '3 days ago' },
                ].map((item, i) => (
                  <div key={i} className="relative pl-10">
                    <div className="absolute left-0 size-7 rounded-full bg-white border-2 border-primary flex items-center justify-center z-10 shadow-sm">
                      <div className="size-2 rounded-full bg-primary" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold">{item.title}</h5>
                      <p className="text-xs text-muted-foreground">{item.detail}</p>
                      <p className="text-[10px] font-bold text-primary uppercase mt-1">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
