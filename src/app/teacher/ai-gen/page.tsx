"use client"

import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Sparkles, 
  BookOpen, 
  BrainCircuit, 
  FileText, 
  Settings, 
  CheckCircle,
  HelpCircle,
  Download,
  Share2
} from 'lucide-react';
import { generatePracticeProblems, type GeneratePracticeProblemsOutput } from '@/ai/flows/generate-practice-problems';
import { cn } from '@/lib/utils';

export default function TeacherAIGenPage() {
  const [material, setMaterial] = useState('');
  const [numProblems, setNumProblems] = useState(5);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [problemTypes, setProblemTypes] = useState<string[]>(['multiple-choice']);
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState<GeneratePracticeProblemsOutput | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!material.trim()) return;

    setLoading(true);
    try {
      const response = await generatePracticeProblems({
        learningMaterial: material,
        numberOfProblems: numProblems,
        difficultyLevel: difficulty,
        problemTypes: problemTypes as any[]
      });
      setQuiz(response);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const toggleType = (type: string) => {
    setProblemTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold flex items-center gap-3">
              <BrainCircuit className="size-8 text-indigo-600" />
              Quiz Generator AI
            </h1>
            <p className="text-muted-foreground">Create personalized practice materials from any lesson text in seconds.</p>
          </div>
          <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-2xl flex items-center gap-3">
            <Sparkles className="size-5 text-indigo-600" />
            <div className="text-sm">
              <p className="font-bold text-indigo-900">Premium Tool</p>
              <p className="text-indigo-700">Unlimited AI generations active</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Generator Form */}
          <Card className="border-none shadow-sm lg:col-span-1 h-fit">
            <CardHeader className="border-b">
              <CardTitle className="text-lg flex items-center gap-2">
                <Settings className="size-5" />
                Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleGenerate} className="space-y-8">
                <div className="space-y-3">
                  <Label className="font-bold">Source Material</Label>
                  <Textarea 
                    placeholder="Paste lesson text, notes, or key concepts here..." 
                    className="min-h-[200px] rounded-xl border-2"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                  />
                  <p className="text-[10px] text-muted-foreground uppercase font-bold text-right">{material.length} / 2000 characters</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <Label className="font-bold">Quantity</Label>
                    <Input 
                      type="number" 
                      min={1} 
                      max={20} 
                      value={numProblems}
                      onChange={(e) => setNumProblems(parseInt(e.target.value))}
                      className="rounded-xl border-2"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label className="font-bold">Level</Label>
                    <Select value={difficulty} onValueChange={(v: any) => setDifficulty(v)}>
                      <SelectTrigger className="rounded-xl border-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="easy">Easy</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="hard">Hard</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="font-bold">Problem Types</Label>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      { id: 'multiple-choice', label: 'Multiple Choice' },
                      { id: 'fill-in-the-blank', label: 'Fill in the Blank' },
                      { id: 'open-ended', label: 'Open Ended' },
                    ].map((type) => (
                      <div key={type.id} className="flex items-center space-x-3 p-3 rounded-xl border hover:bg-muted transition-colors cursor-pointer" onClick={() => toggleType(type.id)}>
                        <Checkbox checked={problemTypes.includes(type.id)} onCheckedChange={() => toggleType(type.id)} />
                        <label className="text-sm font-medium cursor-pointer leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                          {type.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <Button 
                  type="submit" 
                  disabled={loading || !material.trim() || problemTypes.length === 0}
                  className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-bold shadow-lg shadow-indigo-100"
                >
                  {loading ? "Generating Quiz..." : "Magic Generate ✨"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Results Area */}
          <div className="lg:col-span-2 space-y-6">
            {!quiz && !loading ? (
              <div className="h-full min-h-[500px] rounded-3xl border-4 border-dashed border-muted flex flex-col items-center justify-center p-12 text-center text-muted-foreground space-y-4">
                <FileText className="size-20 opacity-10 mb-4" />
                <h3 className="text-2xl font-bold opacity-30">Waiting for Magic...</h3>
                <p className="max-w-xs opacity-40">Paste your content on the left to generate a personalized assessment.</p>
              </div>
            ) : loading ? (
              <div className="space-y-6 animate-pulse">
                {[1, 2, 3].map(i => (
                  <Card key={i} className="border-none shadow-sm h-32 bg-muted/30" />
                ))}
              </div>
            ) : (
              <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
                <div className="flex items-center justify-between px-2">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <CheckCircle className="size-5 text-green-500" />
                    Generated Assessment
                    <Badge variant="outline" className="ml-2">{quiz?.problems.length} Problems</Badge>
                  </h2>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="rounded-full flex gap-2">
                      <Download className="size-4" /> Download
                    </Button>
                    <Button className="rounded-full bg-primary flex gap-2">
                      <Share2 className="size-4" /> Publish to Course
                    </Button>
                  </div>
                </div>

                {quiz?.problems.map((problem, i) => (
                  <Card key={i} className="border-none shadow-sm overflow-hidden">
                    <CardHeader className="bg-muted/30 pb-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-black uppercase text-muted-foreground tracking-widest">Question {i + 1}</span>
                        <Badge variant="secondary" className="capitalize text-[10px]">{problem.type.replace('-', ' ')}</Badge>
                      </div>
                      <CardTitle className="text-lg pt-2 leading-relaxed">{problem.question}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      {problem.type === 'multiple-choice' && problem.options && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {problem.options.map((option, idx) => (
                            <div key={idx} className={cn(
                              "p-4 rounded-xl border-2 flex items-center justify-between",
                              option === problem.answer ? "border-green-200 bg-green-50" : "border-muted"
                            )}>
                              <span className="text-sm font-medium">{option}</span>
                              {option === problem.answer && <CheckCircle className="size-4 text-green-600" />}
                            </div>
                          ))}
                        </div>
                      )}

                      {problem.type === 'fill-in-the-blank' && (
                        <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 border-dashed">
                          <p className="text-sm font-bold text-indigo-900">Answer: <span className="underline decoration-indigo-400 decoration-2 underline-offset-4">{problem.answer}</span></p>
                        </div>
                      )}

                      {problem.type === 'open-ended' && (
                        <div className="bg-slate-50 p-4 rounded-xl border">
                          <p className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest">Sample Model Answer</p>
                          <p className="text-sm leading-relaxed">{problem.answer}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
