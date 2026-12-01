import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, MessageSquare, Github, Twitter, Shield } from 'lucide-react';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main className="container mx-auto max-w-4xl px-4 py-16">
        <div className="mb-12 text-center">
          <h1 className="mb-4 flex items-center justify-center gap-3 text-4xl font-bold">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-violet/15 to-brand-cyan/15 text-primary ring-1 ring-primary/15">
              <Mail className="h-6 w-6" />
            </span>
            <span className="text-gradient">Contact Us</span>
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

      <SiteFooter />
    </div>
  );
}