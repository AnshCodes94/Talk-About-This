'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Sparkles,
  Users,
  Heart,
  MessageSquare,
  ShieldAlert,
  Ban,
  Loader2,
  Check,
  Filter,
} from 'lucide-react';
import { toast } from 'sonner';

interface Interest {
  id: string;
  name: string;
  category: string;
}

interface DiscoverProfile {
  id: string;
  user_id: string;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  interests: Interest[];
  compatibility_score: number;
  is_connected: boolean;
}

function DiscoverContent() {
  const [profiles, setProfiles] = useState<DiscoverProfile[]>([]);
  const [allInterests, setAllInterests] = useState<Interest[]>([]);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [minCompatibility, setMinCompatibility] = useState<number>(0);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [connectingId, setConnectingId] = useState<string | null>(null);
  const [startersByUser, setStartersByUser] = useState<Record<string, string[]>>({});
  const [generatingId, setGeneratingId] = useState<string | null>(null);

  const loadInterests = useCallback(async () => {
    try {
      const res = await fetch('/api/interests');
      if (res.ok) {
        const data = await res.json();
        setAllInterests(data.data || []);
      }
    } catch {
      // Non-fatal
    }
  }, []);

  const loadProfiles = useCallback(async (targetPage = 1, append = false) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('page', String(targetPage));
      params.set('page_size', '10');
      if (selectedInterests.length > 0) {
        params.set('interests', selectedInterests.join(','));
      }
      if (minCompatibility > 0) {
        params.set('min_compatibility', String(minCompatibility));
      }

      const res = await fetch(`/api/discover?${params.toString()}`);
      if (!res.ok) {
        throw new Error('Failed to load profiles');
      }
      const data = await res.json();
      setProfiles(prev => (append ? [...prev, ...(data.data || [])] : data.data || []));
      setTotal(data.total || 0);
      setHasMore(Boolean(data.hasMore));
      setPage(targetPage);
    } catch {
      toast.error('Failed to load discoverable profiles');
    } finally {
      setIsLoading(false);
    }
  }, [selectedInterests, minCompatibility]);

  useEffect(() => {
    loadInterests();
  }, [loadInterests]);

  useEffect(() => {
    loadProfiles(1, false);
  }, [loadProfiles]);

  async function handleConnect(userId: string) {
    setConnectingId(userId);
    try {
      const res = await fetch('/api/connections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ connected_user_id: userId }),
      });

      if (res.ok) {
        toast.success('Connection saved!');
        setProfiles(prev =>
          prev.map(p => (p.user_id === userId ? { ...p, is_connected: true } : p))
        );
      } else {
        const data = await res.json();
        toast.error(data.error || 'Failed to save connection');
      }
    } catch {
      toast.error('Failed to save connection');
    } finally {
      setConnectingId(null);
    }
  }

  async function handleGenerateStarters(userId: string) {
    setGeneratingId(userId);
    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target_user_id: userId }),
      });
      if (res.ok) {
        const data = await res.json();
        setStartersByUser(prev => ({ ...prev, [userId]: data.data || [] }));
        toast.success('Conversation starters ready!');
      } else {
        toast.error('Failed to generate conversation starters');
      }
    } catch {
      toast.error('Failed to generate conversation starters');
    } finally {
      setGeneratingId(null);
    }
  }

  async function handleBlock(userId: string) {
    if (!confirm('Block this user? You will no longer see each other in discovery.')) return;
    try {
      const res = await fetch('/api/block', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ blocked_user_id: userId }),
      });
      if (res.ok) {
        toast.success('User blocked');
        setProfiles(prev => prev.filter(p => p.user_id !== userId));
      } else {
        toast.error('Failed to block user');
      }
    } catch {
      toast.error('Failed to block user');
    }
  }

  async function handleReport(userId: string) {
    const description = prompt('Optional: describe why you are reporting this user:');
    if (description === null) return;
    try {
      const res = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reported_user_id: userId,
          reason: 'inappropriate_content',
          description: description || undefined,
        }),
      });
      if (res.ok) {
        toast.success('Report submitted. Thank you for keeping CommonGround safe.');
      } else {
        toast.error('Failed to submit report');
      }
    } catch {
      toast.error('Failed to submit report');
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="text-xl font-bold">
            CommonGround
          </Link>
          <nav className="flex items-center gap-4">
            <Link href="/dashboard" className="text-sm font-medium hover:underline">
              Dashboard
            </Link>
            <Link href="/connections" className="text-sm font-medium hover:underline">
              Connections
            </Link>
            <Link href="/profile" className="text-sm font-medium hover:underline">
              Profile
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" /> Discover People
          </h2>
          <p className="text-muted-foreground">
            Find people who share your interests. Only opted-in profiles are shown.
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Filter className="h-4 w-4" /> Filters
            </CardTitle>
            <CardDescription>Filter matches by shared interests or minimum compatibility.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="mb-2 block">Interests</Label>
              <div className="flex flex-wrap gap-2">
                {allInterests.map(interest => {
                  const active = selectedInterests.includes(interest.id);
                  return (
                    <button
                      key={interest.id}
                      type="button"
                      onClick={() =>
                        setSelectedInterests(prev =>
                          active ? prev.filter(id => id !== interest.id) : [...prev, interest.id]
                        )
                      }
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                        active
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                      }`}
                    >
                      {interest.name}
                    </button>
                  );
                })}
                {allInterests.length === 0 && (
                  <p className="text-xs text-muted-foreground">No interest tags available.</p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-end gap-4">
              <div className="w-48">
                <Label htmlFor="min_compatibility">Min Compatibility (%)</Label>
                <Input
                  id="min_compatibility"
                  type="number"
                  min={0}
                  max={100}
                  value={minCompatibility}
                  onChange={e => setMinCompatibility(Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
                />
              </div>
              {(selectedInterests.length > 0 || minCompatibility > 0) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSelectedInterests([]);
                    setMinCompatibility(0);
                  }}
                >
                  Reset Filters
                </Button>
              )}
              <span className="text-sm text-muted-foreground ml-auto">
                {total} {total === 1 ? 'profile' : 'profiles'} found
              </span>
            </div>
          </CardContent>
        </Card>

        {isLoading && profiles.length === 0 ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : profiles.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No matching profiles found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your filters or adding more interests to your profile.
              </p>
              <Button asChild variant="outline">
                <Link href="/profile">Update Your Interests</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {profiles.map(profile => (
              <Card key={profile.user_id} className="flex flex-col">
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="font-semibold text-lg">
                        {profile.display_name || 'Anonymous User'}
                      </h3>
                      <Badge variant="secondary" className="mt-1">
                        {profile.compatibility_score}% Match
                      </Badge>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        title="Report user"
                        onClick={() => handleReport(profile.user_id)}
                      >
                        <ShieldAlert className="h-4 w-4 text-muted-foreground" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        title="Block user"
                        onClick={() => handleBlock(profile.user_id)}
                      >
                        <Ban className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </div>
                  </div>

                  {profile.bio && (
                    <p className="text-sm text-muted-foreground mb-4">{profile.bio}</p>
                  )}

                  {profile.interests.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {profile.interests.map(interest => (
                        <Badge key={interest.id} variant="outline" className="text-xs">
                          {interest.name}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {startersByUser[profile.user_id] && (
                    <div className="mb-4 p-3 bg-muted/50 rounded-lg text-sm">
                      <p className="font-medium mb-1">Conversation Starters:</p>
                      <ul className="space-y-1 text-muted-foreground">
                        {startersByUser[profile.user_id].map((s, i) => (
                          <li key={i}>• {s}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-auto pt-3 flex gap-2">
                    <Button
                      size="sm"
                      disabled={profile.is_connected || connectingId === profile.user_id}
                      onClick={() => handleConnect(profile.user_id)}
                      className="flex-1"
                    >
                      {profile.is_connected ? (
                        <>
                          <Check className="h-4 w-4 mr-1" /> Connected
                        </>
                      ) : (
                        <>
                          <Heart className="h-4 w-4 mr-1" /> Connect
                        </>
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={generatingId === profile.user_id}
                      onClick={() => handleGenerateStarters(profile.user_id)}
                    >
                      <MessageSquare className="h-4 w-4 mr-1" /> Starters
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {hasMore && (
          <div className="mt-8 text-center">
            <Button
              variant="outline"
              disabled={isLoading}
              onClick={() => loadProfiles(page + 1, true)}
            >
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Load More
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}

export default function DiscoverPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      }
    >
      <DiscoverContent />
    </Suspense>
  );
}
