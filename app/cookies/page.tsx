import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cookie, Shield, Brain, BarChart, Settings } from 'lucide-react';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main className="container mx-auto max-w-4xl px-4 py-16">
        <div className="mb-12 text-center">
          <h1 className="mb-4 flex items-center justify-center gap-3 text-4xl font-bold">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-violet/15 to-brand-cyan/15 text-primary ring-1 ring-primary/15">
              <Cookie className="h-6 w-6" />
            </span>
            <span className="text-gradient">Cookie Policy</span>
          </h1>
          <p className="text-muted-foreground text-lg">Last updated: December 2024</p>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>What Are Cookies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Cookies are small text files stored on your device when you visit a website. They help the site function properly, remember your preferences, and understand how you use the service.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" /> Necessary Cookies (Always Active)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>These cookies are essential for the website to function and cannot be disabled:</p>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left">
                    <th className="pb-2 font-medium">Cookie</th>
                    <th className="pb-2 font-medium">Purpose</th>
                    <th className="pb-2 font-medium">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr>
                    <td className="py-2 font-mono">sb-*-auth-token</td>
                    <td>Supabase authentication session</td>
                    <td>Session / 1 year (refresh)</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-mono">sb-*-auth-token-code</td>
                    <td>PKCE code verifier for OAuth</td>
                    <td>Session</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-mono">__session</td>
                    <td>Next.js session management</td>
                    <td>Session</td>
                  </tr>
                </tbody>
              </table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" /> Functional Cookies (Optional)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>These cookies remember your preferences:</p>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left">
                    <th className="pb-2 font-medium">Cookie</th>
                    <th className="pb-2 font-medium">Purpose</th>
                    <th className="pb-2 font-medium">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr>
                    <td className="py-2 font-mono">theme</td>
                    <td>Light/dark/system theme preference</td>
                    <td>1 year</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-sm text-muted-foreground">Controlled via your account settings at <a href="/settings" className="underline">/settings</a>.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart className="h-5 w-5" /> Analytics Cookies (Optional, Opt-in)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>With your consent, we may use anonymous analytics to improve the platform:</p>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left">
                    <th className="pb-2 font-medium">Cookie</th>
                    <th className="pb-2 font-medium">Purpose</th>
                    <th className="pb-2 font-medium">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr>
                    <td className="py-2 font-mono">_ga_*</td>
                    <td>Google Analytics (if enabled)</td>
                    <td>2 years</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-mono">_ga</td>
                    <td>Google Analytics session</td>
                    <td>2 years</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-sm text-muted-foreground">
                Analytics cookies are <strong>disabled by default</strong>. Enable them in <a href="/settings/privacy" className="underline">Privacy Settings</a>.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" /> Managing Your Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 list-disc list-inside">
                <li>Essential cookies cannot be disabled (required for security)</li>
                <li>Functional cookies managed in Account Settings</li>
                <li>Analytics cookies require explicit opt-in in Privacy Settings</li>
                <li>You can clear all cookies via your browser settings</li>
                <li>Disabling essential cookies will break authentication</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Third-Party Cookies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We do not set third-party advertising or tracking cookies.</p>
              <p>Supabase (our auth/database provider) sets essential authentication cookies on their domain.</p>
              <p>If analytics are enabled, Google Analytics may set cookies on our domain.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Questions about cookies: privacy@commonground.example (placeholder)</p>
              <p className="text-muted-foreground">This is a draft policy for demonstration purposes. Not legal advice.</p>
            </CardContent>
          </Card>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}