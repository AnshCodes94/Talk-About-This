import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, MessageSquare, Github, Twitter, Shield } from 'lucide-react';

export default function ContactPage() {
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
            <Mail className="h-8 w-8" /> Contact Us
          </h1>
          <p className="text-muted-foreground text-lg">We&apos;d love to hear from you.</p>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" /> General Inquiries
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>For general questions, feedback, or suggestions:</p>
              <p className="font-mono text-primary">hello@commonground.example</p>
              <p className="text-sm text-muted-foreground">(Placeholder email for demonstration)</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" /> Privacy & Data Requests
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>For privacy questions, data access requests, or to exercise your rights:</p>
              <p className="font-mono text-primary">privacy@commonground.example</p>
              <p className="text-sm text-muted-foreground">(Placeholder email for demonstration)</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" /> Security Issues
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>To report security vulnerabilities responsibly:</p>
              <p className="font-mono text-primary">security@commonground.example</p>
              <p className="text-sm text-muted-foreground">(Placeholder email for demonstration)</p>
              <p className="text-sm">Please include details of the vulnerability and steps to reproduce. We appreciate responsible disclosure.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Github className="h-5 w-5" /> Technical & Open Source
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>For technical questions, bug reports, or contributions:</p>
              <p className="font-mono text-primary">github.com/commonground/commonground</p>
              <p className="text-sm text-muted-foreground">(Placeholder repository for demonstration)</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Legal</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                CommonGround is a demonstration project built for a hackathon event.
                The contact information above is placeholder and not monitored.
              </p>
              <p className="text-sm text-muted-foreground">
                For a production deployment, replace with actual contact methods and
                consider adding a contact form with spam protection.
              </p>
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