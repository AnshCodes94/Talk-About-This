import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Users, Shield, MessageSquare, ArrowRight } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">CommonGround</h1>
          <nav className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium hover:underline">Sign in</Link>
            <Link href="/signup"><Button>Get Started</Button></Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Find Your <span className="text-primary">CommonGround</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Connect with people who share your interests. Privacy-first, secure, and built for genuine conversations.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup"><Button size="lg" className="gap-2"><span>Start Connecting</span><ArrowRight className="h-4 w-4" /></Button></Link>
            <Link href="/about"><Button size="lg" variant="outline">Learn More</Button></Link>
          </div>
        </section>

        <section className="container mx-auto px-4 py-20">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Users, title: 'Discover People', desc: 'Find others who share your passions and interests through our intelligent matching system.' },
              { icon: MessageSquare, title: 'Start Conversations', desc: 'Get AI-powered conversation starters tailored to your shared interests.' },
              { icon: Shield, title: 'Privacy First', desc: 'Your data stays yours. Granular privacy controls, opt-in discovery, and no tracking.' },
              { icon: Sparkles, title: 'Smart Matching', desc: 'Compatibility scores based on shared interests, not superficial metrics.' },
            ].map((feature, i) => (
              <Card key={i} className="h-full">
                <CardHeader>
                  <feature.icon className="h-10 w-10 text-primary mb-4" />
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-muted/50 py-20">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-3xl font-bold mb-4">Ready to Connect?</h3>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Join thousands of people finding meaningful connections through shared interests.
            </p>
            <Link href="/signup"><Button size="lg">Create Free Account</Button></Link>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© 2024 CommonGround. All rights reserved.</p>
          <nav className="flex gap-6 text-sm">
            <Link href="/privacy" className="text-muted-foreground hover:underline">Privacy</Link>
            <Link href="/terms" className="text-muted-foreground hover:underline">Terms</Link>
            <Link href="/cookies" className="text-muted-foreground hover:underline">Cookies</Link>
            <Link href="/contact" className="text-muted-foreground hover:underline">Contact</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}