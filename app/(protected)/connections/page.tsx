'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { MessageSquare, Heart, Trash2, Edit, X, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface Connection {
  id: string;
  connected_user_id: string;
  compatibility_score: number | null;
  conversation_starters: string[] | null;
  private_notes: string | null;
  created_at: string;
  connected_user: {
    id: string;
    user_id: string;
    display_name: string | null;
    bio: string | null;
    avatar_url: string | null;
    is_discoverable: boolean;
    show_display_name: boolean;
    show_bio: boolean;
    show_interests: boolean;
    show_activity: boolean;
    user_interests: Array<{ interest: { name: string; category: string } }>;
  } | null;
}

export default function ConnectionsPage() {
  const [connections, setConnections] = useState<Connection[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editNotes, setEditNotes] = useState('');

  async function loadConnections() {
    setIsLoading(true);
    try {
      const res = await fetch('/api/connections');
      if (res.ok) {
        const data = await res.json();
        setConnections(data.data || []);
      }
    } catch {
      toast.error('Failed to load connections');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadConnections();
  }, []);

  async function handleDelete(id: string) {
    if (!confirm('Remove this connection?')) return;

    try {
      const res = await fetch(`/api/connections/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Connection removed');
        setConnections(prev => prev.filter(c => c.id !== id));
      } else {
        toast.error('Failed to remove connection');
      }
    } catch {
      toast.error('Failed to remove connection');
    }
  }

  async function handleUpdateNotes(id: string) {
    try {
      const res = await fetch(`/api/connections/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ private_notes: editNotes }),
      });
      if (res.ok) {
        toast.success('Notes saved');
        setConnections(prev => prev.map(c => c.id === id ? { ...c, private_notes: editNotes } : c));
        setEditingId(null);
        setEditNotes('');
      } else {
        toast.error('Failed to save notes');
      }
    } catch {
      toast.error('Failed to save notes');
    }
  }

  async function handleGenerateStarters(connection: Connection) {
    if (!connection.connected_user) return;

    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target_user_id: connection.connected_user.user_id }),
      });
      if (res.ok) {
        toast.success('Conversation starters generated!');
        loadConnections();
      } else {
        toast.error('Failed to generate starters');
      }
    } catch {
      toast.error('Failed to generate starters');
    }
  }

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
            <a href="/dashboard" className="text-sm font-medium hover:underline">Dashboard</a>
            <a href="/discover" className="text-sm font-medium hover:underline">Discover</a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">
            <Heart className="h-6 w-6" /> Your Connections
          </h2>
          <p className="text-muted-foreground">People you've saved. Add private notes or generate conversation starters.</p>
        </div>

        {connections.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No connections yet</h3>
              <p className="text-muted-foreground mb-4">Discover people who share your interests and save them here.</p>
              <Button asChild>
                <a href="/discover">Discover People</a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {connections.map((connection) => {
              const profile = connection.connected_user;
              const showFields = profile ? {
                display_name: profile.show_display_name,
                bio: profile.show_bio,
                interests: profile.show_interests,
                activity: profile.show_activity,
              } : { display_name: false, bio: false, interests: false, activity: false };

              return (
                <Card key={connection.id}>
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <div className="h-16 w-16 rounded-full bg-muted/50 flex-shrink-0 overflow-hidden">
                        {profile?.avatar_url ? (
                          <img src={profile.avatar_url} alt="" className="h-full w-full object-cover" />
                        ) : (
                          <Heart className="h-8 w-8 text-muted-foreground mx-auto my-4" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-semibold text-lg">
                              {showFields.display_name && profile?.display_name ? profile.display_name : 'Anonymous'}
                            </h3>
                            {connection.compatibility_score !== null && (
                              <Badge className="mt-1" variant="secondary">
                                {connection.compatibility_score}% Match
                              </Badge>
                            )}
                          </div>
                          <div className="flex gap-2 flex-shrink-0">
                            {editingId === connection.id ? (
                              <>
                                <Button size="sm" variant="outline" onClick={() => handleUpdateNotes(connection.id)}>
                                  Save
                                </Button>
                                <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>
                                  <X className="h-4 w-4" />
                                </Button>
                              </>
                            ) : (
                              <>
                                <Button size="sm" variant="outline" onClick={() => {
                                  setEditingId(connection.id);
                                  setEditNotes(connection.private_notes || '');
                                }}>
                                  <Edit className="h-4 w-4 mr-1" /> Notes
                                </Button>
                                <Button size="sm" onClick={() => handleGenerateStarters(connection)}>
                                  <MessageSquare className="h-4 w-4 mr-1" /> Starters
                                </Button>
                                <Button size="sm" variant="destructive" onClick={() => handleDelete(connection.id)}>
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </div>

                        {showFields.bio && profile?.bio && (
                          <p className="text-muted-foreground mt-2 line-clamp-2">{profile.bio}</p>
                        )}

                        {showFields.interests && profile?.user_interests && profile.user_interests.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-3">
                            {profile.user_interests.slice(0, 5).map((ui) => (
                              <Badge key={ui.interest.name} variant="outline" className="text-xs">
                                {ui.interest.name}
                              </Badge>
                            ))}
                            {profile.user_interests.length > 5 && (
                              <Badge variant="outline" className="text-xs">
                                +{profile.user_interests.length - 5} more
                              </Badge>
                            )}
                          </div>
                        )}

                        {editingId === connection.id && (
                          <div className="mt-4">
                            <label className="block text-sm font-medium mb-1">Private Notes</label>
                            <textarea
                              value={editNotes}
                              onChange={(e) => setEditNotes(e.target.value)}
                              className="w-full min-h-[80px] p-2 border rounded-md text-sm"
                              placeholder="Your private notes about this connection..."
                              maxLength={1000}
                            />
                          </div>
                        )}

                        {connection.conversation_starters && connection.conversation_starters.length > 0 && (
                          <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                            <p className="text-sm font-medium mb-2">Conversation Starters:</p>
                            <ul className="space-y-1 text-sm">
                              {connection.conversation_starters.map((starter, i) => (
                                <li key={i} className="text-muted-foreground">• {starter}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {connection.private_notes && editingId !== connection.id && (
                          <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                            <p className="text-sm font-medium mb-1">Your Notes:</p>
                            <p className="text-sm text-muted-foreground">{connection.private_notes}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}