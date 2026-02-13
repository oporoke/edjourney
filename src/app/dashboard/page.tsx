"use client"

import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Play, 
  Star, 
  Zap, 
  Clock, 
  Award, 
  ArrowRight,
  TrendingUp,
  BrainCircuit
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function StudentDashboard() {
  const currentCourses = [
    { id: 'math-101', title: 'Calculus Adventures', progress: 65, nextLesson: 'Limits and Continuity', color: 'bg-blue-500' },
    { id: 'physics-202', title: 'Quantum Wonders', progress: 42, nextLesson: 'Wave-Particle Duality', color: 'bg-purple-500' },
    { id: 'history-303', title: 'The Silk Road', progress: 88, nextLesson: 'Trade Routes of Asia', color: 'bg-orange-500' },
  ];

  const dailyQuests = [
    { title: 'Finish 2 Lessons', xp: 50, completed: false },
    { title: 'Correct Quiz Streak (3)', xp: 100, completed: true },
    { title: 'AI Tutor Session', xp: 25, completed: false },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Welcome Banner */}
        <section className="relative overflow-hidden rounded-3xl p-8 bg-primary text-white shadow-xl shadow-primary/20">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-white/10 -skew-x-12 translate-x-1/2" />
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="space-y-3">
              <h1 className="text-3xl font-extrabold">Good morning, Explorer Alex! 👋</h1>
              <p className="text-primary-foreground/80 text-lg max-w-md">
                You're on a 5-day streak! Complete today's quests to unlock the <span className="text-accent font-bold">Silver Shield</span> badge.
              </p>
              <div className="flex gap-4 pt-2">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full font-bold">
                  Continue Calculus
                </Button>
                <Button size="lg" variant="outline" className="border-white/30 hover:bg-white/10 rounded-full font-bold">
                  View Path
                </Button>
              </div>
            </div>
            <div className="flex items-center gap-8 bg-black/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
              <div className="text-center">
                <p className="text-xs uppercase font-bold text-primary-foreground/70 tracking-widest">Total XP</p>
                <p className="text-4xl font-black text-accent">14,250</p>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <p className="text-xs uppercase font-bold text-primary-foreground/70 tracking-widest">Rank</p>
                <p className="text-4xl font-black">#12</p>
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Stats and Courses */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Play className="size-6 text-primary" />
                Current Adventures
              </h2>
              <Button variant="link" className="text-primary font-bold" asChild>
                <Link href="/courses">View all courses</Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentCourses.map((course) => (
                <Card key={course.id} className="gamified-card border-none shadow-sm overflow-hidden group">
                  <div className={cn("h-2", course.color)} />
                  <CardContent className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{course.title}</h3>
                      <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-tighter">Ongoing</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-muted-foreground">Journey Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>
                    <div className="bg-muted/50 p-3 rounded-xl flex items-center justify-between">
                      <div className="overflow-hidden">
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Up Next</p>
                        <p className="text-sm font-semibold truncate">{course.nextLesson}</p>
                      </div>
                      <Button size="icon" variant="ghost" className="rounded-full bg-white text-primary shadow-sm hover:scale-110 transition-transform" asChild>
                        <Link href={`/courses/${course.id}`}>
                          <Play className="size-4 fill-primary" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              <Link href="/courses" className="border-2 border-dashed border-muted-foreground/20 rounded-2xl flex flex-col items-center justify-center p-8 text-muted-foreground hover:bg-muted/30 hover:border-primary/30 transition-all group">
                <div className="size-12 rounded-full bg-muted flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <Star className="size-6" />
                </div>
                <p className="font-bold">Start a New Journey</p>
                <p className="text-xs text-center">Unlock 100+ expert-led courses</p>
              </Link>
            </div>

            {/* AI Insights Section */}
            <Card className="border-none shadow-sm bg-gradient-to-br from-indigo-50 to-white overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-indigo-600 p-2.5 rounded-xl text-white">
                    <BrainCircuit className="size-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">AI Personalized Insight</h3>
                    <p className="text-sm text-muted-foreground">Your adaptive learning path analysis</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  "Alex, based on your high scores in <span className="text-indigo-600 font-bold italic">Linear Algebra</span>, I've adjusted your calculus path to focus more on multi-variable applications. You're ready for the 'Optimization' module, which usually starts in level 15!"
                </p>
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full">
                  Explore Recommended Topic
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Area: Quests, Leaderboard, etc. */}
          <div className="space-y-8">
            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader className="bg-accent/10 border-b border-accent/10">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <TrendingUp className="size-5 text-accent" />
                    Daily Quests
                  </CardTitle>
                  <span className="text-xs font-bold text-accent-foreground">Reset in 12h</span>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {dailyQuests.map((quest, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl border bg-white shadow-sm hover:border-accent transition-colors">
                    <div className={cn(
                      "size-6 rounded-full flex items-center justify-center border-2",
                      quest.completed ? "bg-accent border-accent text-white" : "border-muted text-transparent"
                    )}>
                      <Star className="size-3 fill-current" />
                    </div>
                    <div className="flex-1">
                      <p className={cn("text-sm font-bold", quest.completed && "line-through text-muted-foreground")}>{quest.title}</p>
                      <p className="text-[10px] text-muted-foreground">+{quest.xp} XP reward</p>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full rounded-full border-accent text-accent hover:bg-accent hover:text-white font-bold">
                  View All Rewards
                </Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader className="border-b">
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <Award className="size-5 text-primary" />
                  Local Leaderboard
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-4">
                {[
                  { rank: 1, name: 'Maya S.', xp: '18,400', level: 15, avatar: '3' },
                  { rank: 2, name: 'You', xp: '14,250', level: 12, avatar: '1', active: true },
                  { rank: 3, name: 'David K.', xp: '12,100', level: 11, avatar: '4' },
                ].map((user) => (
                  <div key={user.rank} className={cn(
                    "flex items-center gap-3 p-3 rounded-xl transition-all",
                    user.active ? "bg-primary/5 ring-1 ring-primary/20" : "hover:bg-muted"
                  )}>
                    <span className="text-xs font-bold text-muted-foreground w-4">{user.rank}</span>
                    <Avatar className="size-8">
                      <AvatarImage src={`https://picsum.photos/seed/${user.avatar}/32/32`} />
                      <AvatarFallback>{user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-bold">{user.name}</p>
                      <p className="text-[10px] text-muted-foreground">Level {user.level} Explorer</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-black text-primary">{user.xp}</p>
                      <p className="text-[8px] text-muted-foreground uppercase font-bold">XP</p>
                    </div>
                  </div>
                ))}
                <Button variant="link" className="w-full text-xs font-bold flex items-center justify-center gap-1" asChild>
                  <Link href="/leaderboard">
                    Full Rankings <ArrowRight className="size-3" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <div className="bg-primary/10 rounded-2xl p-6 text-center space-y-4 border border-primary/20">
              <div className="size-16 mx-auto bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg rotate-3">
                <Clock className="size-8" />
              </div>
              <h4 className="font-bold text-primary">Time for a Break?</h4>
              <p className="text-xs text-muted-foreground">You've been studying for 45 mins. A 5-minute mindfulness exercise can boost retention by 20%!</p>
              <Button size="sm" variant="secondary" className="bg-white rounded-full">
                Take a 5m Break
              </Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
