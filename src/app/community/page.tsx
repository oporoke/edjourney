
"use client"

import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { MessageSquare, Users, Trophy, Search, Plus, Loader2, Sparkles, CheckCircle2 } from 'lucide-react';
import { useCollection, useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { toast } from '@/hooks/use-toast';

export default function CommunityPage() {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newGuildName, setNewGuildName] = useState('');
  const [newGuildDesc, setNewGuildDesc] = useState('');

  // Fetch all guilds in the organization - only when user is available
  const guildsQuery = useMemoFirebase(() => {
    if (!db || !user) return null;
    return collection(db, 'organizations', 'default-org', 'studyGroups');
  }, [db, user]);

  const { data: guilds, isLoading: isGuildsLoading } = useCollection(guildsQuery);

  const handleCreateGuild = () => {
    if (!db || !user || !newGuildName.trim()) return;

    const guildId = `guild-${Date.now()}`;
    const guildRef = doc(db, 'organizations', 'default-org', 'studyGroups', guildId);
    
    const guildData = {
      id: guildId,
      name: newGuildName,
      description: newGuildDesc,
      ownerId: user.uid,
      organizationId: 'default-org',
      createdAt: new Date().toISOString(),
      members: {
        [user.uid]: {
          role: 'owner',
          displayName: user.displayName || 'Explorer'
        }
      }
    };

    setDocumentNonBlocking(guildRef, guildData, { merge: true });

    const membershipRef = doc(db, 'organizations', 'default-org', 'studyGroups', guildId, 'members', user.uid);
    setDocumentNonBlocking(membershipRef, {
      id: user.uid,
      studyGroupId: guildId,
      learnerId: user.uid,
      role: 'owner',
      joinedAt: new Date().toISOString(),
      organizationId: 'default-org'
    }, { merge: true });

    setIsCreateDialogOpen(false);
    setNewGuildName('');
    setNewGuildDesc('');
    toast({
      title: "Guild Created!",
      description: `Welcome to the ${newGuildName} guild.`,
    });
  };

  const handleJoinGuild = (guild: any) => {
    if (!db || !user) return;

    const guildRef = doc(db, 'organizations', 'default-org', 'studyGroups', guild.id);
    
    const updatedMembers = {
      ...guild.members,
      [user.uid]: {
        role: 'member',
        displayName: user.displayName || 'Explorer'
      }
    };

    setDocumentNonBlocking(guildRef, { members: updatedMembers }, { merge: true });

    const membershipRef = doc(db, 'organizations', 'default-org', 'studyGroups', guild.id, 'members', user.uid);
    setDocumentNonBlocking(membershipRef, {
      id: user.uid,
      studyGroupId: guild.id,
      learnerId: user.uid,
      role: 'member',
      joinedAt: new Date().toISOString(),
      organizationId: 'default-org'
    }, { merge: true });

    toast({
      title: "Joined Guild!",
      description: `You are now a member of ${guild.name}.`,
    });
  };

  const isUserMember = (guild: any) => {
    return user && guild.members && !!guild.members[user.uid];
  };

  if (isUserLoading) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <Loader2 className="size-12 animate-spin text-primary opacity-20" />
          <p className="font-bold text-muted-foreground">Identifying Explorer...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-black tracking-tight">Explorer Community</h1>
            <p className="text-muted-foreground text-lg">Join study guilds and collaborate with fellow adventurers.</p>
          </div>
          
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 rounded-full font-bold gap-2">
                <Plus className="size-4" /> Create Study Guild
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] rounded-3xl">
              <DialogHeader>
                <DialogTitle>Form a New Guild</DialogTitle>
                <DialogDescription>
                  Gather your fellow explorers. Give your guild a name and purpose.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Guild Name</Label>
                  <Input 
                    id="name" 
                    placeholder="e.g. Quantum Questers" 
                    value={newGuildName}
                    onChange={(e) => setNewGuildName(e.target.value)}
                    className="rounded-xl h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="desc">Purpose / Description</Label>
                  <Textarea 
                    id="desc" 
                    placeholder="What will this guild achieve?" 
                    value={newGuildDesc}
                    onChange={(e) => setNewGuildDesc(e.target.value)}
                    className="rounded-xl min-h-[100px]"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button 
                  onClick={handleCreateGuild} 
                  disabled={!newGuildName.trim()}
                  className="rounded-full w-full font-bold h-12"
                >
                  Unveil Guild
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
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
                {isGuildsLoading ? (
                  <div className="flex justify-center p-4"><Loader2 className="animate-spin size-4 text-muted-foreground" /></div>
                ) : guilds?.filter(isUserMember).length === 0 ? (
                  <p className="text-xs text-muted-foreground p-2">You haven't joined any guilds yet.</p>
                ) : (
                  guilds?.filter(isUserMember).map((guild) => (
                    <div key={guild.id} className="flex items-center gap-3 p-2 hover:bg-muted rounded-xl cursor-pointer transition-colors group">
                      <div className="bg-primary/10 size-10 rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                        <Users className="size-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">{guild.name}</p>
                        <p className="text-[10px] text-muted-foreground">{Object.keys(guild.members || {}).length} Explorers</p>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            <div className="bg-accent/10 p-6 rounded-2xl border border-accent/20 text-center space-y-3">
              <Trophy className="size-8 text-accent mx-auto" />
              <p className="text-sm font-bold">Guild Challenge Live!</p>
              <p className="text-xs text-muted-foreground">The most active guild this week earns a unique badge.</p>
              <Button size="sm" variant="secondary" className="w-full rounded-full bg-white shadow-sm">View Challenge</Button>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-8">
            <section className="space-y-4">
              <h2 className="text-xl font-bold flex items-center gap-2 px-2">
                <Sparkles className="size-5 text-accent" /> Discover New Guilds
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {isGuildsLoading ? (
                  <div className="col-span-2 flex flex-col items-center justify-center py-12 gap-4">
                    <Loader2 className="size-8 animate-spin text-primary opacity-20" />
                    <p className="text-sm text-muted-foreground font-bold">Summoning guilds...</p>
                  </div>
                ) : guilds?.length === 0 ? (
                  <Card className="col-span-2 p-12 text-center bg-muted/20 border-dashed border-2">
                    <p className="text-muted-foreground">No guilds exist in this realm yet. Be the first to create one!</p>
                  </Card>
                ) : (
                  guilds?.map((guild) => (
                    <Card key={guild.id} className="border-none shadow-sm hover:shadow-md transition-all rounded-2xl overflow-hidden">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <CardTitle className="text-lg">{guild.name}</CardTitle>
                          <Badge variant="outline" className="text-[10px] uppercase font-bold">
                            {Object.keys(guild.members || {}).length} Members
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground line-clamp-2 h-10">{guild.description}</p>
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex -space-x-2">
                            {Object.keys(guild.members || {}).slice(0, 3).map((mid) => (
                              <Avatar key={mid} className="size-6 border-2 border-white">
                                <AvatarImage src={`https://picsum.photos/seed/${mid}/24/24`} />
                                <AvatarFallback>{guild.members[mid].displayName?.[0] || '?'}</AvatarFallback>
                              </Avatar>
                            ))}
                          </div>
                          {isUserMember(guild) ? (
                            <Button variant="ghost" disabled className="text-green-600 font-bold gap-1 bg-green-50 rounded-full h-9">
                              <CheckCircle2 className="size-4" /> Member
                            </Button>
                          ) : (
                            <Button 
                              onClick={() => handleJoinGuild(guild)} 
                              size="sm" 
                              className="rounded-full bg-primary hover:bg-primary/90 font-bold px-6 h-9"
                            >
                              Join Guild
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </section>

            <div className="h-px bg-border my-4" />

            <section className="space-y-6">
              <div className="flex gap-4">
                <Button variant="outline" className="rounded-full bg-white border-primary text-primary font-bold">Latest Posts</Button>
                <Button variant="ghost" className="rounded-full text-muted-foreground font-bold">Popular Discussions</Button>
              </div>

              {[1, 2].map(i => (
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
                      <p className="text-sm text-muted-foreground">Calculus Wizards • Mastery Path</p>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <h3 className="text-lg font-bold">Anyone else struggling with the Integration by Parts quest?</h3>
                    <p className="text-slate-600 leading-relaxed">
                      The AI tutor gave a great explanation, but I still can't get the correct XP reward for the final exercise. Any tips from fellow wizards?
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
            </section>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
