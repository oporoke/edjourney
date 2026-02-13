"use client"

import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  Send, 
  Sparkles, 
  BookOpen, 
  ChevronRight, 
  Lightbulb, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { aiTutorAssistant, type AITutorAssistantOutput } from '@/ai/flows/ai-tutor-assistant';

export default function AITutorPage() {
  const [concept, setConcept] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AITutorAssistantOutput | null>(null);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!concept.trim()) return;

    setLoading(true);
    try {
      const response = await aiTutorAssistant({ concept });
      setResult(response);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
        <header className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-3 rounded-2xl text-primary">
              <Brain className="size-8" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">AI Tutor Assistant</h1>
              <p className="text-muted-foreground">Ask me anything about your current courses. I'll explain concepts and guide you step-by-step.</p>
            </div>
          </div>
        </header>

        <Card className="border-none shadow-xl shadow-primary/5 bg-white overflow-hidden">
          <CardHeader className="bg-primary/5 border-b border-primary/10">
            <CardTitle className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2">
              <Sparkles className="size-4" />
              What are you struggling with today?
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleAsk} className="space-y-6">
              <div className="space-y-4">
                <label className="text-sm font-bold text-muted-foreground px-1">Describe the concept or problem:</label>
                <Textarea 
                  placeholder="e.g., How do derivatives represent the slope of a curve? Or explain Wave-Particle Duality simply."
                  className="min-h-[120px] text-lg rounded-2xl border-2 focus-visible:ring-primary focus-visible:border-primary p-4"
                  value={concept}
                  onChange={(e) => setConcept(e.target.value)}
                />
              </div>
              <div className="flex justify-between items-center">
                <div className="flex gap-2">
                  <Badge variant="outline" className="cursor-pointer hover:bg-muted" onClick={() => setConcept('Explain the Pythagorean theorem')}>Pythagorean theorem</Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-muted" onClick={() => setConcept('How does photosyntesis work?')}>Photosynthesis</Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-muted" onClick={() => setConcept('Capitalism vs Socialism')}>Economic Systems</Badge>
                </div>
                <Button 
                  type="submit" 
                  disabled={loading || !concept.trim()} 
                  className="bg-primary hover:bg-primary/90 rounded-full px-8 h-12 text-md font-bold shadow-lg shadow-primary/20 flex gap-2"
                >
                  {loading ? (
                    <>Processing...</>
                  ) : (
                    <>Ask My Tutor <Send className="size-4" /></>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {result && (
          <div className="space-y-8 animate-in slide-in-from-top-4 duration-500">
            {/* Explanation */}
            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Lightbulb className="size-5" />
                  Explanation
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0 prose prose-slate max-w-none">
                <div className="text-lg leading-relaxed text-slate-700 bg-primary/5 p-6 rounded-2xl italic border-l-4 border-primary">
                  "{result.explanation}"
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Step by Step */}
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-600">
                    <BookOpen className="size-5" />
                    Step-by-Step Guidance
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <div className="space-y-4">
                    {result.stepByStepGuidance.map((step, i) => (
                      <div key={i} className="flex gap-4">
                        <div className="size-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-black shrink-0">
                          {i + 1}
                        </div>
                        <p className="text-sm font-medium pt-1 text-slate-700">{step}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Mistakes & Resources */}
              <div className="space-y-8">
                {result.commonMistakes && (
                  <Card className="border-none shadow-lg bg-red-50/50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-red-600">
                        <AlertCircle className="size-5" />
                        Common Pitfalls
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 pt-0 text-sm text-red-800 leading-relaxed font-medium">
                      {result.commonMistakes}
                    </CardContent>
                  </Card>
                )}

                {result.furtherResources && (
                  <Card className="border-none shadow-lg">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-accent-foreground">
                        <HelpCircle className="size-5 text-accent" />
                        Next Steps
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 pt-0 text-sm text-slate-600">
                      <p className="mb-4">{result.furtherResources}</p>
                      <Button variant="outline" className="w-full rounded-full border-primary text-primary hover:bg-primary hover:text-white">
                        Generate Practice Problems on this Topic
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
            
            <div className="flex justify-center py-8">
              <Button variant="ghost" onClick={() => setResult(null)} className="text-muted-foreground font-bold">
                Reset and Ask Another Question
              </Button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}