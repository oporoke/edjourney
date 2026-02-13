"use client"

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/firebase';
import { initiateEmailSignIn, initiateEmailSignUp, initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Rocket, Github, Mail, Sparkles } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const auth = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    initiateEmailSignIn(auth, email, password);
    // Navigation is handled by auth state change elsewhere, 
    // but for immediate UX we redirect on success in a real app.
    // Here we'll just wait for the state listener.
    setTimeout(() => router.push('/dashboard'), 1500);
  };

  const handleEmailSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    initiateEmailSignUp(auth, email, password);
    setTimeout(() => router.push('/dashboard'), 1500);
  };

  const handleGuestLogin = () => {
    setIsLoading(true);
    initiateAnonymousSignIn(auth);
    setTimeout(() => router.push('/dashboard'), 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="bg-primary size-12 rounded-2xl text-white flex items-center justify-center mx-auto shadow-lg shadow-primary/20">
            <Rocket className="size-8" />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-primary">EdJourney</h1>
          <p className="text-muted-foreground">Continue your epic adventure</p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 h-12 rounded-full p-1 bg-white border">
            <TabsTrigger value="login" className="rounded-full font-bold">Login</TabsTrigger>
            <TabsTrigger value="signup" className="rounded-full font-bold">Sign Up</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <Card className="border-none shadow-xl rounded-2xl overflow-hidden">
              <CardHeader>
                <CardTitle>Welcome Back</CardTitle>
                <CardDescription>Enter your credentials to resume your journey.</CardDescription>
              </CardHeader>
              <form onSubmit={handleEmailLogin}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Input 
                      type="email" 
                      placeholder="alex@explorer.com" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="rounded-xl h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Input 
                      type="password" 
                      placeholder="••••••••" 
                      value={password} 
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="rounded-xl h-12"
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                  <Button type="submit" disabled={isLoading} className="w-full h-12 rounded-full font-bold">
                    {isLoading ? "Signing In..." : "Log In"}
                  </Button>
                  <div className="relative w-full">
                    <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
                    <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-muted-foreground font-bold">Or continue with</span></div>
                  </div>
                  <Button type="button" variant="outline" onClick={handleGuestLogin} className="w-full h-12 rounded-full font-bold gap-2">
                    <Sparkles className="size-4 text-accent" /> Explore as Guest
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>

          <TabsContent value="signup">
            <Card className="border-none shadow-xl rounded-2xl overflow-hidden">
              <CardHeader>
                <CardTitle>Create Account</CardTitle>
                <CardDescription>Start your educational adventure today.</CardDescription>
              </CardHeader>
              <form onSubmit={handleEmailSignUp}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Input 
                      type="email" 
                      placeholder="alex@explorer.com" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="rounded-xl h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Input 
                      type="password" 
                      placeholder="Create a password" 
                      value={password} 
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="rounded-xl h-12"
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                  <Button type="submit" disabled={isLoading} className="w-full h-12 rounded-full font-bold bg-accent text-accent-foreground hover:bg-accent/90">
                    {isLoading ? "Creating..." : "Start Journey"}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
        </Tabs>

        <p className="text-center text-xs text-muted-foreground px-8">
          By continuing, you agree to EdJourney's <span className="underline cursor-pointer">Terms of Service</span> and <span className="underline cursor-pointer">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
}
