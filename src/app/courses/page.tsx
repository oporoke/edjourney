
"use client"

import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, BookOpen, Star, Clock, Filter, PlayCircle } from 'lucide-react';
import Link from 'next/link';

const COURSES = [
  {
    id: 'math-101',
    title: 'Calculus Adventures',
    description: 'Master limits, derivatives, and integrals through interactive challenges.',
    level: 'Intermediate',
    duration: '12 weeks',
    rating: 4.8,
    image: 'https://picsum.photos/seed/calc/600/400',
    enrolled: true
  },
  {
    id: 'phys-202',
    title: 'Quantum Wonders',
    description: 'Explore the strange world of subatomic particles and wave functions.',
    level: 'Advanced',
    duration: '10 weeks',
    rating: 4.9,
    image: 'https://picsum.photos/seed/phys/600/400',
    enrolled: true
  },
  {
    id: 'hist-303',
    title: 'The Silk Road',
    description: 'A journey through the trade routes that shaped the ancient world.',
    level: 'Beginner',
    duration: '8 weeks',
    rating: 4.7,
    image: 'https://picsum.photos/seed/hist/600/400',
    enrolled: false
  },
  {
    id: 'bio-404',
    title: 'Cellular Biology',
    description: 'Dive deep into the microscopic machinery of living organisms.',
    level: 'Intermediate',
    duration: '14 weeks',
    rating: 4.6,
    image: 'https://picsum.photos/seed/bio/600/400',
    enrolled: false
  }
];

export default function CoursesPage() {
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COURSES.map((course) => (
            <Card key={course.id} className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-2xl flex flex-col">
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-white/90 text-primary hover:bg-white backdrop-blur-sm font-bold">
                    {course.level}
                  </Badge>
                </div>
                {course.enrolled && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-primary text-white font-bold">
                      ENROLLED
                    </Badge>
                  </div>
                )}
              </div>
              <CardHeader className="flex-1">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-1 text-xs font-bold text-accent-foreground">
                    <Star className="size-3 fill-accent text-accent" />
                    {course.rating}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground font-medium">
                    <Clock className="size-3" />
                    {course.duration}
                  </div>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">{course.title}</CardTitle>
                <CardDescription className="line-clamp-2 mt-2">{course.description}</CardDescription>
              </CardHeader>
              <CardFooter className="pt-0 p-6">
                <Button className="w-full rounded-full font-bold h-12" asChild>
                  <Link href={`/courses/${course.id}`}>
                    {course.enrolled ? (
                      <>Continue Adventure <PlayCircle className="ml-2 size-4" /></>
                    ) : (
                      <>Start This Journey</>
                    )}
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
