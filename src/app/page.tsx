import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Zap, Brain, Target, Users, BookOpen, Rocket, CheckCircle2 } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="px-6 h-16 flex items-center justify-between bg-white border-b sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg text-white">
            <Rocket className="size-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-primary">EdJourney</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</Link>
          <Link href="#gamification" className="text-sm font-medium hover:text-primary transition-colors">Gamification</Link>
          <Link href="#ai" className="text-sm font-medium hover:text-primary transition-colors">AI Learning</Link>
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild className="bg-primary">
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 px-6 md:px-12 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-8 relative z-10">
              <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium text-primary bg-primary/5">
                <Zap className="size-4 mr-2" />
                The Future of Learning is Here
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
                Turn Every Lesson into an <span className="text-primary">Epic Adventure.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-xl">
                The gamified LMS that uses AI to personalize your path, challenge your skills, and reward your growth. Join the 50,000+ students mastering subjects today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="h-14 px-8 text-lg font-semibold bg-primary hover:bg-primary/90 rounded-full" asChild>
                  <Link href="/dashboard">Start Your Journey</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold rounded-full">
                  Explore Courses
                </Button>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img key={i} className="h-8 w-8 rounded-full border-2 border-white" src={`https://picsum.photos/seed/${i}/32/32`} alt="user" />
                  ))}
                </div>
                <span>Join <span className="font-bold text-foreground">12.5k+</span> active explorers this week</span>
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-accent/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
              <Card className="relative overflow-hidden border-none shadow-2xl rounded-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://picsum.photos/seed/edjourney/800/600" 
                  alt="Learning Dashboard" 
                  className="w-full h-auto object-cover"
                  data-ai-hint="learning app"
                />
              </Card>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section id="features" className="py-24 px-6 bg-muted/30">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold tracking-tight">Everything You Need to Master Anything</h2>
              <p className="text-muted-foreground">We combine advanced pedagogy with game design to keep you motivated and learning effectively.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Brain, title: "Adaptive Learning", desc: "AI adjusts lesson difficulty in real-time based on your personal performance markers." },
                { icon: Trophy, title: "Gamified Progress", desc: "Earn XP, badges, and gems. Unlock new levels and climb the global leaderboards." },
                { icon: Target, title: "Skill Trees", desc: "Visualize your learning journey through interactive skill trees and prerequisite maps." },
                { icon: Users, title: "Study Guilds", desc: "Join collaborative study groups and compete together in team-based knowledge challenges." },
                { icon: BookOpen, title: "Rich Media", desc: "Interactive videos, 3D models, and code playgrounds built directly into your lessons." },
                { icon: Zap, title: "AI Tutor", desc: "Get 24/7 personalized explanations and step-by-step guidance whenever you're stuck." },
              ].map((feature, i) => (
                <Card key={i} className="gamified-card border-none shadow-sm">
                  <CardContent className="pt-8 space-y-4">
                    <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center text-primary">
                      <feature.icon className="size-6" />
                    </div>
                    <h3 className="text-xl font-bold">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6 bg-primary">
          <div className="max-w-4xl mx-auto text-center space-y-10">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">Ready to start your educational adventure?</h2>
            <p className="text-xl text-primary-foreground/80">Join thousands of students and transform the way you learn forever.</p>
            <Button size="lg" variant="secondary" className="h-16 px-12 text-xl font-bold rounded-full shadow-xl hover:scale-105 transition-transform" asChild>
              <Link href="/dashboard">Join Now - It's Free</Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Rocket className="size-6 text-primary" />
            <span className="text-xl font-bold text-primary">EdJourney</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2024 EdJourney Inc. Empowering learners worldwide.</p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}