'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Loader2, Shield, Mail, Key, LogOut, UserX, AlertTriangle } from 'lucide-react';

export default function SecuritySettingsPage() {
  const [user, setUser] = useState<{
    email: string;
    email_confirmed_at: string | null;
    created_at: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSigningOutAll, setIsSigningOutAll] = useState(false);

  async function loadUser() {
    try {
      const res = await fetch('/api/auth/user');
      if (res.ok) {
        const data = await res.json();
        setUser(data.data);
      }
    } catch {
      toast.error('Failed to load user data');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadUser();
  }, []);

  async function handleSignOutAll() {
    setIsSigningOutAll(true);
    try {
      const res = await fetch('/api/auth/signout-all', { method: 'POST' });
      if (res.ok) {
        toast.success('Signed out of all sessions');
        window.location.href = '/login';
      } else {
        toast.error('Failed to sign out of all sessions');
      }
    } catch {
      toast.error('Failed to sign out of all sessions');
    } finally {
      setIsSigningOutAll(false);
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
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-10 max-w-3xl">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">
            <Shield className="h-6 w-6" /> Security Settings
          </h2>
          <p className="text-muted-foreground">Manage your authentication and account security.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5" /> Email Verification
            </CardTitle>
            <CardDescription>Verify your email address to secure your account.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Email Address</Label>
                <p className="text-sm text-muted-foreground">{user?.email || 'Not loaded'}</p>
              </div>
              <span className={user?.email_confirmed_at ? 'text-green-600' : 'text-yellow-600'}>
                {user?.email_confirmed_at ? 'Verified' : 'Not Verified'}
              </span>
            </div>

            {!user?.email_confirmed_at && (
              <Button variant="outline" onClick={() => toast.info('Email verification resend not implemented yet')}>
                Resend Verification Email
              </Button>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="h-5 w-5" /> Password
            </CardTitle>
            <CardDescription>Change your password regularly for better security.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" asChild>
              <a href="/reset-password">Change Password</a>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LogOut className="h-5 w-5" /> Active Sessions
            </CardTitle>
            <CardDescription>Manage your active login sessions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Current Session</Label>
                <p className="text-sm text-muted-foreground">This device</p>
              </div>
              <span className="text-green-600">Active Now</span>
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <Label>Sign Out Everywhere</Label>
                <p className="text-sm text-muted-foreground">Sign out of all devices and sessions</p>
              </div>
              <Button variant="outline" onClick={handleSignOutAll} loading={isSigningOutAll}>
                <LogOut className="h-4 w-4 mr-2" /> Sign Out All Sessions
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-destructive/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" /> Danger Zone
            </CardTitle>
            <CardDescription>Irreversible actions that permanently affect your account.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="destructive" asChild>
                <a href="/settings/account">Delete Account</a>
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Deleting your account will permanently remove all your data including profile, connections, and preferences.
              This action cannot be undone.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
            <CardDescription>Basic information about your account.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div>
                <Label>Account Created</Label>
                <p>{user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'Unknown'}</p>
              </div>
              <div>
                <Label>Email Verified</Label>
                <p>{user?.email_confirmed_at ? new Date(user.email_confirmed_at).toLocaleDateString() : 'Not verified'}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}