import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Shield, Users, AlertTriangle, Gavel } from 'lucide-react';

export default function TermsPage() {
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
            <FileText className="h-8 w-8" /> Terms of Service
          </h1>
          <p className="text-muted-foreground text-lg">Last updated: December 2024</p>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>1. Acceptance of Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>By accessing and using CommonGround, you agree to be bound by these Terms of Service. If you do not agree, please do not use the service.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>2. Eligibility</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 list-disc list-inside">
                <li>You must be at least 13 years old (or the age of digital consent in your jurisdiction)</li>
                <li>You must provide accurate registration information</li>
                <li>You may not create multiple accounts</li>
                <li>You may not use the service if previously banned</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>3. Account Responsibilities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 list-disc list-inside">
                <li>Keep your password secure and confidential</li>
                <li>Notify us immediately of unauthorized access</li>
                <li>You are responsible for all activity under your account</li>
                <li>Do not share your account with others</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>4. Acceptable Use</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>You agree not to:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Harass, threaten, or intimidate other users</li>
                <li>Create fake profiles or impersonate others</li>
                <li>Post illegal, harmful, or offensive content</li>
                <li>Spam or send unsolicited messages</li>
                <li>Attempt to reverse engineer or hack the service</li>
                <li>Scrape or collect data without permission</li>
                <li>Use the service for commercial purposes without authorization</li>
                <li>Violate any applicable laws or regulations</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>5. Content & Intellectual Property</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 list-disc list-inside">
                <li>You retain ownership of content you post</li>
                <li>You grant us a license to display your profile content to other users per your visibility settings</li>
                <li>You may not copy other users&apos; content without permission</li>
                <li>Our platform code, design, and trademarks remain our property</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>6. Privacy & Data</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Your data is handled per our <a href="/privacy" className="underline hover:text-primary">Privacy Policy</a>. Key points:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Profile visibility is opt-in</li>
                <li>You control what data is shared</li>
                <li>AI processing requires explicit consent</li>
                <li>You can export or delete your data anytime</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>7. Safety Features</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 list-disc list-inside">
                <li>Block users to prevent contact</li>
                <li>Report users for violations</li>
                <li>Opt out of discovery completely</li>
                <li>No automatic sharing of contact information</li>
              </ul>
              <p className="text-muted-foreground"><strong>Disclaimer:</strong> Compatibility scores and conversation starters do not guarantee personal safety or trustworthiness. Always exercise caution when meeting new people.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>8. Service Availability</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 list-disc list-inside">
                <li>We strive for high uptime but do not guarantee 100% availability</li>
                <li>Scheduled maintenance may temporarily affect access</li>
                <li>Features may be modified or discontinued with notice</li>
                <li>AI features depend on third-party provider availability</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>9. Account Suspension & Termination</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We may suspend or terminate accounts that violate these terms:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Repeated harassment or abuse reports</li>
                <li>Fake profiles or impersonation</li>
                <li>Illegal activity</li>
                <li>Spam or automated abuse</li>
                <li>Circumventing security measures</li>
              </ul>
              <p>You may delete your account anytime in Settings.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>10. Disclaimers & Limitation of Liability</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 list-disc list-inside">
                <li>Service provided &quot;as is&quot; without warranties</li>
                <li>We are not liable for user interactions or meetings</li>
                <li>AI-generated content may be inaccurate</li>
                <li>Maximum liability limited to fees paid (if any)</li>
                <li>Not responsible for third-party service failures</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>11. Changes to Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We may update these terms. Continued use constitutes acceptance. Material changes will be communicated via email or in-app notification.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>12. Governing Law & Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>These terms are governed by applicable law. For questions:</p>
              <p>Email: legal@commonground.example (placeholder)</p>
              <p className="text-muted-foreground">This is draft terms for demonstration purposes. Not legal advice.</p>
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