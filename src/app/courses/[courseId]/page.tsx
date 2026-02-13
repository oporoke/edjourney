
"use client"

import React from 'react';
import { useParams } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Lock, 
  CheckCircle, 
  Play, 
  Brain, 
  Trophy,
  ArrowLeft,
  Sparkles,
  Loader2
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useDoc, useMemoFirebase, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';

export default function CourseDetail() {
  const params = useParams();
  const courseId = params.courseId as string;
  const db = useFirestore();

  const courseRef = useMemoFirebase(() => {
    if (!db || !courseId) return null;
    return doc(db, 'organizations', 'default-org', 'courses', courseId);
  }, [db, courseId]);

  const { data: course, isLoading } = useDoc(courseRef);

  // Mock topics for the skill map (since we haven't nested topics in Firestore yet)
  const mockTopics = [
    { id: 't1', name: 'Foundations & Basics', status: 'completed' },
    { id: 't2', name: 'Core Principles', status: 'active' },
    { id: 't3', name: 'Advanced Applications', status: 'locked' },
    { id: 't4', name: 'Expert Techniques', status: 'locked' },
    { id: 't5', name: 'Final Mastery Challenge', status: 'locked' },
  ];

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <Loader2 className="size-12 animate-spin text-primary opacity-20" />
          <p className="font-bold text-muted-foreground">Preparing your journey...</p>
        </div>
      </DashboardLayout>
    );
  }

  const courseTitle = course?.name || 'Exploring Journey';

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-10">
        <Link href="/courses" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-bold text-sm w-fit">
          <ArrowLeft className="size-4" /> Back to Journeys
        </Link>

        <header className="space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="space-y-4">
              <Badge variant="outline" className="border-primary text-primary font-bold">COURSE IN PROGRESS</Badge>
              <h1 className="text-4xl font-black tracking-tight">{courseTitle}</h1>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2 font-bold">
                  <Trophy className="size-4 text-accent" />
                  <span>3,500 XP Earned</span>
                </div>
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle className="size-4 text-green-500" />
                  <span>1 / 5 Topics Complete</span>
                </div>
              </div>
            </div>
            <Button size="lg" className="bg-primary hover:bg-primary/90 rounded-full h-14 px-8 font-black text-lg shadow-xl shadow-primary/20">
              Resume Journey <Play className="ml-2 size-4 fill-current" />
            </Button>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm font-bold">
              <span>Overall Mastery</span>
              <span className="text-primary">20%</span>
            </div>
            <Progress value={20} className="h-3 bg-primary/10" />
          </div>
        </header>

        {/* Skill Map Visualization */}
        <section className="bg-white rounded-3xl p-8 border shadow-sm space-y-8 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Brain className="size-64" />
          </div>
          <div className="flex items-center justify-between relative z-10">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-lg">
                <Sparkles className="size-5 text-primary" />
              </div>
              Your Path to Mastery
            </h2>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-xs font-bold">
                <div className="size-3 rounded-full bg-green-500" /> Mastered
              </div>
              <div className="flex items-center gap-2 text-xs font-bold">
                <div className="size-3 rounded-full bg-primary" /> Active
              </div>
              <div className="flex items-center gap-2 text-xs font-bold">
                <div className="size-3 rounded-full bg-muted" /> Locked
              </div>
            </div>
          </div>

          <div className="relative flex flex-col items-center gap-12 py-12">
            <div className="absolute inset-y-0 left-1/2 w-1 bg-muted -translate-x-1/2" />
            
            {mockTopics.map((topic, i) => (
              <div key={topic.id} className="relative flex items-center group w-full max-w-sm">
                <div className={cn(
                  "relative z-10 size-16 rounded-full flex items-center justify-center border-4 shadow-lg transition-all duration-500 group-hover:scale-110",
                  topic.status === 'completed' ? "bg-green-500 border-green-100 text-white" :
                  topic.status === 'active' ? "bg-primary border-primary/20 text-white animate-pulse" :
                  "bg-muted border-white text-muted-foreground"
                )}>
                  {topic.status === 'completed' ? <CheckCircle className="size-8" /> : 
                   topic.status === 'locked' ? <Lock className="size-8" /> : 
                   <span className="text-2xl font-black">{i + 1}</span>}
                </div>
                
                <Card className={cn(
                  "ml-8 flex-1 border-none shadow-md rounded-2xl transition-all duration-300",
                  topic.status === 'active' ? "ring-2 ring-primary bg-primary/5 translate-x-2" : "bg-white",
                  topic.status === 'locked' && "opacity-50"
                )}>
                  <CardContent className="p-4 flex justify-between items-center">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-muted-foreground">Topic {i + 1}</p>
                      <h3 className="font-bold">{topic.name}</h3>
                    </div>
                    {topic.status === 'active' && <Button size="sm" className="rounded-full px-4 h-8 text-xs font-bold">ENTER</Button>}
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* AI Insight */}
        <Card className="border-none shadow-lg bg-gradient-to-r from-primary/10 to-transparent overflow-hidden">
          <CardContent className="p-8 flex flex-col md:flex-row items-center gap-8">
            <div className="bg-white p-4 rounded-2xl shadow-sm">
              <Brain className="size-12 text-primary" />
            </div>
            <div className="space-y-2 flex-1">
              <h3 className="text-xl font-bold">AI Path Adjustment</h3>
              <p className="text-muted-foreground">
                Our AI suggests skipping basic drills if you've already demonstrated high proficiency in previous modules.
              </p>
            </div>
            <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-white font-bold whitespace-nowrap">
              Check Analysis
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
