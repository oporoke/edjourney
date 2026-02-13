
"use client"

import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, BookOpen, Star, Clock, Filter, PlayCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

export default function CoursesPage() {
  const db = useFirestore();
  
  // We'll fetch courses from a specific organization (mocking org ID for now)
  const coursesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, 'organizations', 'default-org', 'courses');
  }, [db]);

  const { data: courses, isLoading } = useCollection(coursesQuery);

  // Fallback courses for demonstration if DB is empty
  const fallbackCourses = [
    {
      id: 'math-101',
      name: 'Calculus Adventures',
      description: 'Master limits, derivatives, and integrals through interactive challenges.',
      difficultyLevel: 'Intermediate',
      duration: '12 weeks',
      rating: 4.8,
      image: 'https://picsum.photos/seed/calc/600/400',
    },
    {
      id: 'phys-202',
      name: 'Quantum Wonders',
      description: 'Explore the strange world of subatomic particles and wave functions.',
      difficultyLevel: 'Advanced',
      duration: '10 weeks',
      rating: 4.9,
      image: 'https://picsum.photos/seed/phys/600/400',
    }
  ];

  const displayCourses = courses && courses.length > 0 ? courses : fallbackCourses;

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold tracking-tight">Learning Journeys</h1>
            <p className="text-muted-foreground">Choose your next adventure and expand your knowledge.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-full max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input placeholder="Search courses..." className="pl-10 rounded-full bg-white" />
            </div>
            <Button variant="outline" className="rounded-full gap-2">
              <Filter className="size-4" /> Filters
            </Button>
          </div>
        </header>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="size-12 animate-spin text-primary opacity-20" />
            <p className="text-muted-foreground font-medium">Summoning courses...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayCourses.map((course: any) => (
              <Card key={course.id} className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-2xl flex flex-col">
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={course.image || `https://picsum.photos/seed/${course.id}/600/400`} 
                    alt={course.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint="course subject"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 text-primary hover:bg-white backdrop-blur-sm font-bold">
                      {course.difficultyLevel}
                    </Badge>
                  </div>
                </div>
                <CardHeader className="flex-1">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-1 text-xs font-bold text-accent-foreground">
                      <Star className="size-3 fill-accent text-accent" />
                      {course.rating || '4.5'}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground font-medium">
                      <Clock className="size-3" />
                      {course.duration || 'Variable'}
                    </div>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">{course.name}</CardTitle>
                  <CardDescription className="line-clamp-2 mt-2">{course.description}</CardDescription>
                </CardHeader>
                <CardFooter className="pt-0 p-6">
                  <Button className="w-full rounded-full font-bold h-12" asChild>
                    <Link href={`/courses/${course.id}`}>
                      Continue Adventure <PlayCircle className="ml-2 size-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
