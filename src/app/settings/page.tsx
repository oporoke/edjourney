"use client"

import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Bell, Shield, User, Volume2, Moon, Globe } from 'lucide-react';

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
        <header>
          <h1 className="text-3xl font-black tracking-tight">Settings</h1>
          <p className="text-muted-foreground text-lg">Manage your account preferences and learning experience.</p>
        </header>

        <div className="grid gap-8">
          {/* Profile Settings */}
          <Card className="border-none shadow-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="size-5 text-primary" />
                Account Preferences
              </CardTitle>
              <CardDescription>Personalize your public explorer profile.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                <div>
                  <p className="font-bold">Public Profile</p>
                  <p className="text-sm text-muted-foreground">Allow others to see your level and badges.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                <div>
                  <p className="font-bold">Leaderboard Participation</p>
                  <p className="text-sm text-muted-foreground">Show your XP rank on global and local boards.</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="border-none shadow-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="size-5 text-accent" />
                Learning Notifications
              </CardTitle>
              <CardDescription>Get notified about quests and course updates.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                <div>
                  <p className="font-bold">Daily Quest Reminders</p>
                  <p className="text-sm text-muted-foreground">Stay on track with your 5-day streak.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                <div>
                  <p className="font-bold">AI Path Adjustments</p>
                  <p className="text-sm text-muted-foreground">Notifications when AI modifies your learning route.</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          {/* Interface Settings */}
          <Card className="border-none shadow-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Volume2 className="size-5 text-blue-500" />
                Interface & Accessibility
              </CardTitle>
              <CardDescription>Customize how you interact with EdJourney.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                <div className="flex items-center gap-3">
                  <Moon className="size-4" />
                  <p className="font-bold">Dark Mode</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                <div className="flex items-center gap-3">
                  <Globe className="size-4" />
                  <p className="font-bold">Language</p>
                </div>
                <Button variant="outline" size="sm" className="rounded-full">English (US)</Button>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4">
            <Button variant="ghost" className="rounded-full font-bold">Discard Changes</Button>
            <Button className="rounded-full font-bold px-8">Save All Settings</Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
