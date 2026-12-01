'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { Loader2, Save, ArrowRight, Sparkles, Tag, User, Eye } from 'lucide-react';

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState({
    display_name: '',
    bio: '',
    avatar_url: '',
    is_discoverable: false,
    show_display_name: false,
    show_bio: false,
    show_interests: false,
    show_activity: false,
    ai_personalization_consent: false,
    analytics_consent: false,
  });
  const [interests, setInterests] = useState<string[]>([]);
  const [allInterests, setAllInterests] = useState<Array<{id: string, name: string, category: string}>>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  async function loadInterests() {
    try {
      const res = await fetch('/api/interests');
      if (res.ok) {
        const data = await res.json();
        setAllInterests(data.data || []);
      }
    } catch {
      toast.error('Failed to load interests');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadInterests();
  }, []);

  async function handleProfileSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSaving(true);

    const res = await fetch('/api/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        display_name: profile.display_name,
        bio: profile.bio,
        avatar_url: profile.avatar_url,
      }),
    });

    if (res.ok) {
      toast.success('Profile saved');
      setStep(2);
    } else {
      toast.error('Failed to save profile');
    }
    setIsSaving(false);
  }

  async function handleInterestsSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSaving(true);

    const res = await fetch('/api/profile/interests', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ interest_ids: interests }),
    });

    if (res.ok) {
      toast.success('Interests saved');
      setStep(3);
    } else {
      toast.error('Failed to save interests');
    }
    setIsSaving(false);
  }

  async function handleVisibilitySubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSaving(true);

    const res = await fetch('/api/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        is_discoverable: profile.is_discoverable,
        show_display_name: profile.show_display_name,
        show_bio: profile.show_bio,
        show_interests: profile.show_interests,
        show_activity: profile.show_activity,
        ai_personalization_consent: profile.ai_personalization_consent,
        analytics_consent: profile.analytics_consent,
      }),
    });

    if (res.ok) {
      toast.success('All set! Welcome to CommonGround');
      router.push('/dashboard');
      router.refresh();
    } else {
      toast.error('Failed to save settings');
    }
    setIsSaving(false);
  }

  const groupedInterests = allInterests.reduce((acc, interest) => {
    if (!acc[interest.category]) acc[interest.category] = [];
    acc[interest.category].push(interest);
    return acc;
  }, {} as Record<string, typeof allInterests>);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const steps = [
    { num: 1, label: 'Profile', icon: User },
    { num: 2, label: 'Interests', icon: Tag },
    { num: 3, label: 'Visibility', icon: Eye },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">CommonGround</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-10 max-w-2xl">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((s, i) => (
              <div key={s.num} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                    step >= s.num ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {step > s.num ? <Sparkles className="h-5 w-5" /> : s.num}
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`w-16 h-0.5 mx-2 ${
                      step > s.num ? 'bg-primary' : 'bg-muted'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground text-center">
            Step {step} of {steps.length}: {steps[step - 1].label}
          </p>
        </div>

        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" /> Your Profile
              </CardTitle>
              <CardDescription>Help others get to know you. All fields are optional.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleProfileSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="display_name">Display Name</Label>
                  <Input
                    id="display_name"
                    name="display_name"
                    value={profile.display_name}
                    onChange={(e) => setProfile({ ...profile, display_name: e.target.value })}
                    placeholder="Your name"
                    maxLength={50}
                  />
                </div>

                <div>
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    name="bio"
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    placeholder="Tell us about yourself..."
                    maxLength={500}
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="avatar_url">Avatar URL (optional)</Label>
                  <Input
                    id="avatar_url"
                    name="avatar_url"
                    value={profile.avatar_url}
                    onChange={(e) => setProfile({ ...profile, avatar_url: e.target.value })}
                    placeholder="https://example.com/avatar.png"
                  />
                </div>

                <Button type="submit" className="w-full" loading={isSaving}>
                  <Save className="h-4 w-4 mr-2" /> Continue
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Tag className="h-5 w-5" /> Your Interests
              </CardTitle>
              <CardDescription>Select up to 20 interests. These help us match you with like-minded people.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleInterestsSubmit} className="space-y-6">
                {Object.entries(groupedInterests).map(([category, categoryInterests]) => (
                  <div key={category}>
                    <h4 className="text-sm font-medium text-muted-foreground mb-3 text-uppercase tracking-wide">
                      {category}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {categoryInterests.map((interest) => (
                        <label
                          key={interest.id}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm cursor-pointer transition-colors ${
                            interests.includes(interest.id)
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                          }`}
                        >
                          <input
                            type="checkbox"
                            name="interest_ids"
                            value={interest.id}
                            checked={interests.includes(interest.id)}
                            onChange={() => {
                              setInterests(prev =>
                                prev.includes(interest.id)
                                  ? prev.filter(id => id !== interest.id)
                                  : [...prev, interest.id]
                              );
                            }}
                            className="sr-only"
                          />
                          <span>{interest.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="text-sm text-muted-foreground">
                  {interests.length} of 20 selected
                </div>

                <Button type="submit" className="w-full" loading={isSaving} disabled={interests.length === 0}>
                  <Save className="h-4 w-4 mr-2" /> Continue
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" /> Visibility Settings
              </CardTitle>
              <CardDescription>Control what others see when they discover your profile. You can change this anytime.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleVisibilitySubmit} className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Make my profile discoverable</Label>
                      <p className="text-sm text-muted-foreground">Allow others to find you in discovery</p>
                    </div>
                    <Switch
                      name="is_discoverable"
                      checked={profile.is_discoverable}
                      onCheckedChange={(checked) => setProfile({ ...profile, is_discoverable: checked })}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Show Display Name</Label>
                      <p className="text-sm text-muted-foreground">Visible when discoverable</p>
                    </div>
                    <Switch
                      name="show_display_name"
                      checked={profile.show_display_name}
                      disabled={!profile.is_discoverable}
                      onCheckedChange={(checked) => setProfile({ ...profile, show_display_name: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Show Bio</Label>
                      <p className="text-sm text-muted-foreground">Visible when discoverable</p>
                    </div>
                    <Switch
                      name="show_bio"
                      checked={profile.show_bio}
                      disabled={!profile.is_discoverable}
                      onCheckedChange={(checked) => setProfile({ ...profile, show_bio: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Show Interests</Label>
                      <p className="text-sm text-muted-foreground">Visible when discoverable</p>
                    </div>
                    <Switch
                      name="show_interests"
                      checked={profile.show_interests}
                      disabled={!profile.is_discoverable}
                      onCheckedChange={(checked) => setProfile({ ...profile, show_interests: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Show Activity</Label>
                      <p className="text-sm text-muted-foreground">Visible when discoverable</p>
                    </div>
                    <Switch
                      name="show_activity"
                      checked={profile.show_activity}
                      disabled={!profile.is_discoverable}
                      onCheckedChange={(checked) => setProfile({ ...profile, show_activity: checked })}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>AI Personalization</Label>
                      <p className="text-sm text-muted-foreground">Allow AI to use your profile for personalized suggestions</p>
                    </div>
                    <Switch
                      name="ai_personalization_consent"
                      checked={profile.ai_personalization_consent}
                      onCheckedChange={(checked) => setProfile({ ...profile, ai_personalization_consent: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Analytics</Label>
                      <p className="text-sm text-muted-foreground">Help us improve with anonymous usage data</p>
                    </div>
                    <Switch
                      name="analytics_consent"
                      checked={profile.analytics_consent}
                      onCheckedChange={(checked) => setProfile({ ...profile, analytics_consent: checked })}
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full" loading={isSaving}>
                  <Save className="h-4 w-4 mr-2" /> Complete Setup
                  <Sparkles className="h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}