import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cookie, Shield, Brain, BarChart, Settings } from 'lucide-react';

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">CommonGround</h1>
          <nav className="flex items-center gap-4">
            <a href="/" className="text-sm font-medium hover:underline">Home</a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-2">
            <Cookie className="h-8 w-8" /> Cookie Policy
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

      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 CommonGround. <a href="/privacy" className="underline">Privacy</a> · <a href="/terms" className="underline">Terms</a> · <a href="/cookies" className="underline">Cookies</a></p>
        </div>
      </footer>
    </div>
  );
}