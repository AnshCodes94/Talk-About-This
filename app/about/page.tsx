import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Info, Users, Sparkles, Shield, Heart, Code } from 'lucide-react';

export default function AboutPage() {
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
            <Info className="h-8 w-8" /> About CommonGround
          </h1>
          <p className="text-muted-foreground text-lg">Building meaningful connections through shared interests.</p>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" /> Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>CommonGround was created to help people find genuine connections based on what actually matters: shared interests, values, and passions.</p>
              <p>Unlike traditional social platforms that optimize for engagement and attention, we optimize for meaningful interactions. Every feature is designed to help you start real conversations with people who share your passions.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5" /> Core Principles
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Privacy First</strong>
                    <p className="text-sm text-muted-foreground">Your data belongs to you. Opt-in discovery, granular visibility controls, no tracking by default.</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Users className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Authentic Connections</strong>
                    <p className="text-sm text-muted-foreground">Match on interests, not appearances. AI-powered conversation starters to break the ice naturally.</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Code className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Security by Design</strong>
                    <p className="text-sm text-muted-foreground">Row-level security, secure sessions, rate limiting, and input validation on every endpoint.</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Sparkles className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>User Control</strong>
                    <p className="text-sm text-muted-foreground">Export your data, delete your account, withdraw consent anytime. No dark patterns.</p>
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" /> Technology Stack
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 list-disc list-inside">
                <li><strong>Framework:</strong> Next.js 14 (App Router)</li>
                <li><strong>Language:</strong> TypeScript</li>
                <li><strong>Styling:</strong> Tailwind CSS</li>
                <li><strong>Authentication:</strong> Supabase Auth with SSR</li>
                <li><strong>Database:</strong> Supabase PostgreSQL with RLS</li>
                <li><strong>Validation:</strong> Zod</li>
                <li><strong>UI Components:</strong> Radix UI primitives</li>
                <li><strong>AI:</strong> OpenAI-compatible API</li>
                <li><strong>Testing:</strong> Jest, pgTAP for database</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" /> Security Features
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 list-disc list-inside">
                <li>Supabase Auth with secure SSR sessions</li>
                <li>Row Level Security on all application tables</li>
                <li>Server-side authorization on every protected route</li>
                <li>Zod validation on all API endpoints</li>
                <li>Rate limiting on auth and AI endpoints</li>
                <li>Content Security Policy headers</li>
                <li>Secure cookies (HttpOnly, Secure, SameSite)</li>
                <li>No secrets in client-side code</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Project Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-yellow-600"><strong>This is a hackathon prototype.</strong></p>
              <p>Built for a 6-12 hour vibe-coding event. Not all features are complete.</p>
              <ul className="space-y-2 list-disc list-inside text-sm">
                <li>✅ Authentication (signup, login, password reset)</li>
                <li>✅ Protected routes with middleware</li>
                <li>✅ Database schema with RLS policies</li>
                <li>✅ Profile management with privacy controls</li>
                <li>✅ Interest selection and discovery</li>
                <li>✅ Connection saving</li>
                <li>✅ AI conversation starters</li>
                <li>✅ Privacy settings and consent management</li>
                <li>✅ Account export and deletion</li>
                <li>✅ Security headers and rate limiting structure</li>
                <li>⚠️ Google OAuth (not implemented)</li>
                <li>⚠️ MFA (not implemented)</li>
                <li>⚠️ Admin dashboard (not implemented)</li>
                <li>⚠️ Automated security tests (structure only)</li>
                <li>⚠️ Real-time notifications (not implemented)</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 CommonGround. <a href="/privacy" className="underline">Privacy</a> · <a href="/terms" className="underline">Terms</a></p>
        </div>
      </footer>
    </div>
  );
}