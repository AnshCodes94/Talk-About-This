'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { Loader2, Save, Tag, User, Mail, Eye, EyeOff } from 'lucide-react';

export default function ProfilePage() {
  const [profile, setProfile] = useState<{
    display_name: string;
    bio: string;
    avatar_url: string;
    is_discoverable: boolean;
    show_display_name: boolean;
    show_bio: boolean;
    show_interests: boolean;
    show_activity: boolean;
    ai_personalization_consent: boolean;
    analytics_consent: boolean;
  } | null>(null);
  const [interests, setInterests] = useState<string[]>([]);
  const [allInterests, setAllInterests] = useState<Array<{id: string, name: string, category: string}>>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'interests' | 'visibility'>('profile');

  async function loadData() {
    try {
      const [profileRes, interestsRes, allInterestsRes] = await Promise.all([
        fetch('/api/profile'),
        fetch('/api/profile/interests'),
        fetch('/api/interests'),
      ]);

      if (profileRes.ok) {
        const data = await profileRes.json();
        setProfile(
          data.data || {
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
          }
        );
      }
      if (interestsRes.ok) {
        const data = await interestsRes.json();
        setInterests(data.data || []);
      }
      if (allInterestsRes.ok) {
        const data = await allInterestsRes.json();
        setAllInterests(data.data || []);
      }
    } catch {
      toast.error('Failed to load profile');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleProfileSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!profile) return;
    setIsSaving(true);

    const res = await fetch('/api/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        display_name: profile.display_name || '',
        bio: profile.bio || '',
        avatar_url: profile.avatar_url || '',
      }),
    });

    if (res.ok) {
      toast.success('Profile updated');
      const data = await res.json();
      if (data.data) setProfile(data.data);
    } else {
      toast.error('Failed to update profile');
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
      toast.success('Interests updated');
      const data = await res.json();
      setInterests(data.data || []);
    } else {
      toast.error('Failed to update interests');
    }
    setIsSaving(false);
  }

  async function handleVisibilitySubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!profile) return;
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
      toast.success('Visibility settings updated');
      const data = await res.json();
      if (data.data) setProfile(data.data);
    } else {
      toast.error('Failed to update visibility settings');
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

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">CommonGround</h1>
          <nav className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <a href="/dashboard">Dashboard</a>
            </Button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-10 max-w-3xl">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Edit Profile</h2>
          <p className="text-muted-foreground">Manage your profile, interests, and visibility settings.</p>
        </div>

        <div className="flex gap-2 mb-6 border-b" role="tablist">
          {[
            { id: 'profile', label: 'Profile', icon: User },
            { id: 'interests', label: 'Interests', icon: Tag },
            { id: 'visibility', label: 'Visibility', icon: Eye },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              role="tab"
              aria-selected={activeTab === id}
              onClick={() => setActiveTab(id as typeof activeTab)}
              className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px ${
                activeTab === id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className="h-4 w-4 inline mr-1" /> {label}
            </button>
          ))}
        </div>

        {activeTab === 'profile' && profile && (
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>This information helps others get to know you.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleProfileSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="display_name">Display Name</Label>
                  <Input
                    id="display_name"
                    name="display_name"
                    value={profile.display_name || ''}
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
                    value={profile.bio || ''}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    placeholder="Tell us about yourself..."
                    maxLength={500}
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="avatar_url">Avatar URL</Label>
                  <Input
                    id="avatar_url"
                    name="avatar_url"
                    value={profile.avatar_url || ''}
                    onChange={(e) => setProfile({ ...profile, avatar_url: e.target.value })}
                    placeholder="https://example.com/avatar.png"
                  />
                </div>

                <Button type="submit" className="w-full sm:w-auto" loading={isSaving}>
                  <Save className="h-4 w-4 mr-2" /> Save Changes
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {activeTab === 'interests' && (
          <Card>
            <CardHeader>
              <CardTitle>Your Interests</CardTitle>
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

                <Button type="submit" className="w-full sm:w-auto" loading={isSaving}>
                  <Save className="h-4 w-4 mr-2" /> Save Interests
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {activeTab === 'visibility' && profile && (
          <Card>
            <CardHeader>
              <CardTitle>Profile Visibility</CardTitle>
              <CardDescription>Control what others can see when they discover your profile.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleVisibilitySubmit} className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Discoverable</Label>
                      <p className="text-sm text-muted-foreground">Allow your profile to appear in discovery</p>
                    </div>
                    <Switch
                      name="is_discoverable"
                      checked={profile.is_discoverable}
                      onCheckedChange={(checked) => {
                        setProfile(prev => prev ? { ...prev, is_discoverable: checked } : null);
                      }}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Show Display Name</Label>
                      <p className="text-sm text-muted-foreground">Visible when profile is discoverable</p>
                    </div>
                    <Switch
                      name="show_display_name"
                      checked={profile.show_display_name}
                      disabled={!profile.is_discoverable}
                      onCheckedChange={(checked) => {
                        setProfile(prev => prev ? { ...prev, show_display_name: checked } : null);
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Show Bio</Label>
                      <p className="text-sm text-muted-foreground">Visible when profile is discoverable</p>
                    </div>
                    <Switch
                      name="show_bio"
                      checked={profile.show_bio}
                      disabled={!profile.is_discoverable}
                      onCheckedChange={(checked) => {
                        setProfile(prev => prev ? { ...prev, show_bio: checked } : null);
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Show Interests</Label>
                      <p className="text-sm text-muted-foreground">Visible when profile is discoverable</p>
                    </div>
                    <Switch
                      name="show_interests"
                      checked={profile.show_interests}
                      disabled={!profile.is_discoverable}
                      onCheckedChange={(checked) => {
                        setProfile(prev => prev ? { ...prev, show_interests: checked } : null);
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Show Activity</Label>
                      <p className="text-sm text-muted-foreground">Visible when profile is discoverable</p>
                    </div>
                    <Switch
                      name="show_activity"
                      checked={profile.show_activity}
                      disabled={!profile.is_discoverable}
                      onCheckedChange={(checked) => {
                        setProfile(prev => prev ? { ...prev, show_activity: checked } : null);
                      }}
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
                      onCheckedChange={(checked) => {
                        setProfile(prev => prev ? { ...prev, ai_personalization_consent: checked } : null);
                      }}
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
                      onCheckedChange={(checked) => {
                        setProfile(prev => prev ? { ...prev, analytics_consent: checked } : null);
                      }}
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full sm:w-auto" loading={isSaving}>
                  <Save className="h-4 w-4 mr-2" /> Save Visibility Settings
                </Button>
              </form>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}