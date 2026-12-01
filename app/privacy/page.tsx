import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Database, User, Brain, Globe, Clock, Mail, FileText } from 'lucide-react';

export default function PrivacyPage() {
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
            <Shield className="h-8 w-8" /> Privacy Policy
          </h1>
          <p className="text-muted-foreground text-lg">Last updated: December 2024</p>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>1. Data We Collect</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We collect the following categories of personal data:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li><strong>Account Data:</strong> Email address (required for authentication)</li>
                <li><strong>Profile Data:</strong> Display name, bio, avatar URL (all optional)</li>
                <li><strong>Interest Data:</strong> Selected interests from our catalogue (optional)</li>
                <li><strong>Connection Data:</strong> Saved connections, private notes, compatibility scores</li>
                <li><strong>Preference Data:</strong> Theme preference, notification settings</li>
                <li><strong>Consent Data:</strong> Privacy notice acceptance, terms acceptance, AI processing consent, analytics consent</li>
                <li><strong>Technical Data:</strong> IP address, browser type, access times (for security and abuse prevention)</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>2. How We Use Your Data</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 list-disc list-inside">
                <li><strong>Authentication:</strong> Email and password for secure account access</li>
                <li><strong>Profile Display:</strong> Only opted-in fields shown to other users in discovery</li>
                <li><strong>Matching:</strong> Interests used to calculate compatibility scores</li>
                <li><strong>AI Personalization:</strong> With consent, profile data sent to AI provider for conversation starters</li>
                <li><strong>Analytics:</strong> With consent, anonymous usage data for platform improvement</li>
                <li><strong>Security:</strong> Rate limiting, abuse prevention, fraud detection</li>
                <li><strong>Legal Compliance:</strong> Consent records, data export, deletion requests</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>3. Profile Visibility & Discovery</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p><strong>Opt-in by default:</strong> Your profile is not discoverable unless you explicitly enable it.</p>
              <p>When discoverable, you control which fields are visible:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Display name</li>
                <li>Bio</li>
                <li>Interests</li>
                <li>Activity status</li>
              </ul>
              <p><strong>Never exposed:</strong> Email address, password, authentication tokens, private notes, internal IDs.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>4. AI Processing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>With your explicit consent, we send minimal profile data to our AI provider (OpenAI-compatible) to generate conversation starters.</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Only display name, bio, and interests are shared</li>
                <li>Email, private notes, and authentication data are never sent</li>
                <li>You can withdraw consent at any time in Privacy Settings</li>
                <li>Fallback conversation starters used when AI is unavailable</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>5. Third-Party Services</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 list-disc list-inside">
                <li><strong>Supabase:</strong> Authentication, database, and storage</li>
                <li><strong>AI Provider:</strong> Conversation starter generation (with consent)</li>
                <li><strong>Vercel/Hosting:</strong> Application hosting and CDN</li>
              </ul>
              <p>We do not sell your data to third parties.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>6. Data Retention</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 list-disc list-inside">
                <li>Account data: Retained while account is active</li>
                <li>Connection data: Retained until deleted by you</li>
                <li>Consent records: Retained for legal compliance (minimum 3 years)</li>
                <li>Technical logs: Retained for 30 days for security</li>
                <li>Deleted account data: Removed within 30 days of deletion request</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>7. Your Rights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 list-disc list-inside">
                <li><strong>Access:</strong> Export all your data in JSON format</li>
                <li><strong>Rectification:</strong> Update your profile and preferences anytime</li>
                <li><strong>Erasure:</strong> Delete your account and all associated data</li>
                <li><strong>Restriction:</strong> Withdraw AI/analytics consent anytime</li>
                <li><strong>Portability:</strong> Data export in machine-readable format</li>
                <li><strong>Objection:</strong> Opt out of discovery and data processing</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>8. Security Measures</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 list-disc list-inside">
                <li>Supabase Auth with secure session management</li>
                <li>Row Level Security on all database tables</li>
                <li>HTTPS enforcement, secure cookies, CSP headers</li>
                <li>Rate limiting on authentication and API endpoints</li>
                <li>Input validation and sanitization on all endpoints</li>
                <li>No passwords or tokens stored in client-side storage</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>9. Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>For privacy questions or to exercise your rights:</p>
              <p>Email: privacy@commonground.example (placeholder)</p>
              <p>This is a draft policy for demonstration purposes. Not legal advice.</p>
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