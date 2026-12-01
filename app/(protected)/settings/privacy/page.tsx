'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Loader2, Save, Shield, Brain, BarChart } from 'lucide-react';

export default function PrivacySettingsPage() {
  const [settings, setSettings] = useState<{
    is_discoverable: boolean;
    show_display_name: boolean;
    show_bio: boolean;
    show_interests: boolean;
    show_activity: boolean;
    ai_personalization_consent: boolean;
    analytics_consent: boolean;
  } | null>(null);
  const [consents, setConsents] = useState<Array<{
    consent_type: string;
    accepted: boolean;
    policy_version: string;
  }>>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  async function loadData() {
    try {
      const [settingsRes, consentsRes] = await Promise.all([
        fetch('/api/privacy/settings'),
        fetch('/api/consent'),
      ]);

      if (settingsRes.ok) {
        const data = await settingsRes.json();
        setSettings(data.data);
      }
      if (consentsRes.ok) {
        const data = await consentsRes.json();
        setConsents(data.data || []);
      }
    } catch {
      toast.error('Failed to load settings');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleConsentChange(consentType: string, accepted: boolean) {
    setIsSaving(true);
    try {
      const formData = new FormData();
      formData.append('consent_type', consentType);
      formData.append('accepted', accepted.toString());
      formData.append('policy_version', '1.0');

      const res = await fetch('/api/consent', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        toast.success(`${consentType} consent updated`);
        setConsents(prev => prev.map(c =>
          c.consent_type === consentType ? { ...c, accepted } : c
        ));
        if (consentType === 'ai_personalization') {
          setSettings(prev => prev ? { ...prev, ai_personalization_consent: accepted } : null);
        }
        if (consentType === 'analytics') {
          setSettings(prev => prev ? { ...prev, analytics_consent: accepted } : null);
        }
      } else {
        toast.error('Failed to update consent');
      }
    } catch {
      toast.error('Failed to update consent');
    } finally {
      setIsSaving(false);
    }
  }

  async function handleVisibilityChange(field: string, value: boolean) {
    setSettings(prev => prev ? { ...prev, [field]: value } : null);
  }

  async function handleVisibilitySubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!settings) return;
    setIsSaving(true);
    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          is_discoverable: settings.is_discoverable,
          show_display_name: settings.show_display_name,
          show_bio: settings.show_bio,
          show_interests: settings.show_interests,
          show_activity: settings.show_activity,
        }),
      });

      if (res.ok) {
        toast.success('Visibility settings updated');
        const data = await res.json();
        setSettings(data.data);
      } else {
        toast.error('Failed to update visibility settings');
      }
    } catch {
      toast.error('Failed to update visibility settings');
    } finally {
      setIsSaving(false);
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
            <Shield className="h-6 w-6" /> Privacy Settings
          </h2>
          <p className="text-muted-foreground">Control your data, visibility, and how your information is used.</p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" /> Profile Visibility
              </CardTitle>
              <CardDescription>Control what others see when they discover your profile.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleVisibilitySubmit} className="space-y-6">
                {settings && (
                  <>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Discoverable</Label>
                        <p className="text-sm text-muted-foreground">Allow your profile to appear in discovery results</p>
                      </div>
                      <Switch
                        name="is_discoverable"
                        checked={settings.is_discoverable}
                        onCheckedChange={(checked) => handleVisibilityChange('is_discoverable', checked)}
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
                        checked={settings.show_display_name}
                        disabled={!settings.is_discoverable}
                        onCheckedChange={(checked) => handleVisibilityChange('show_display_name', checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Show Bio</Label>
                        <p className="text-sm text-muted-foreground">Visible when profile is discoverable</p>
                      </div>
                      <Switch
                        name="show_bio"
                        checked={settings.show_bio}
                        disabled={!settings.is_discoverable}
                        onCheckedChange={(checked) => handleVisibilityChange('show_bio', checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Show Interests</Label>
                        <p className="text-sm text-muted-foreground">Visible when profile is discoverable</p>
                      </div>
                      <Switch
                        name="show_interests"
                        checked={settings.show_interests}
                        disabled={!settings.is_discoverable}
                        onCheckedChange={(checked) => handleVisibilityChange('show_interests', checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Show Activity</Label>
                        <p className="text-sm text-muted-foreground">Visible when profile is discoverable</p>
                      </div>
                      <Switch
                        name="show_activity"
                        checked={settings.show_activity}
                        disabled={!settings.is_discoverable}
                        onCheckedChange={(checked) => handleVisibilityChange('show_activity', checked)}
                      />
                    </div>
                  </>
                )}

                <Button type="submit" className="w-full sm:w-auto" loading={isSaving}>
                  <Save className="h-4 w-4 mr-2" /> Save Visibility Settings
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" /> AI Personalization
              </CardTitle>
              <CardDescription>Allow AI to use your profile data for personalized conversation starters and matching.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <Label>AI Personalization Consent</Label>
                  <p className="text-sm text-muted-foreground">
                    Your profile data (interests, bio) may be sent to our AI provider to generate personalized conversation starters.
                    You can withdraw this consent at any time.
                  </p>
                </div>
                <Switch
                  checked={settings?.ai_personalization_consent || false}
                  onCheckedChange={(checked) => handleConsentChange('ai_personalization', checked)}
                  disabled={isSaving}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart className="h-5 w-5" /> Analytics
              </CardTitle>
              <CardDescription>Help us improve CommonGround with anonymous usage data.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Analytics Consent</Label>
                  <p className="text-sm text-muted-foreground">
                    We collect anonymous usage statistics to improve the platform. No personal data is included.
                    You can withdraw this consent at any time.
                  </p>
                </div>
                <Switch
                  checked={settings?.analytics_consent || false}
                  onCheckedChange={(checked) => handleConsentChange('analytics', checked)}
                  disabled={isSaving}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Consent History</CardTitle>
              <CardDescription>Your consent records for legal compliance.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {consents.map((consent) => (
                  <div key={`${consent.consent_type}-${consent.policy_version}`} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium capitalize">{consent.consent_type.replace('_', ' ')}</p>
                      <p className="text-sm text-muted-foreground">Version {consent.policy_version}</p>
                    </div>
                    <span className={consent.accepted ? 'text-green-600' : 'text-gray-500'}>
                      {consent.accepted ? 'Accepted' : 'Withdrawn'}
                    </span>
                  </div>
                ))}
                {consents.length === 0 && (
                  <p className="text-muted-foreground text-center py-4">No consent records found.</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-destructive/50">
            <CardHeader>
              <CardTitle className="text-destructive">Data Management</CardTitle>
              <CardDescription>Export or delete your account data.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="outline" asChild>
                  <a href="/settings/account">Manage Account Data</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}