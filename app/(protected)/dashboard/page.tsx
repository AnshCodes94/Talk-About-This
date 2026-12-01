import { getUser } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Sparkles, Users, ArrowRight, Settings, Plus } from 'lucide-react';

export default async function DashboardPage() {
  const user = await getUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">CommonGround</h1>
          <nav className="flex items-center gap-4">
            <Link href="/settings" className="text-sm font-medium hover:underline">
              <Settings className="h-4 w-4 inline mr-1" /> Settings
            </Link>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/api/auth/signout">Sign Out</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-10">
        <div className="max-w-4xl mx-auto">
          <section className="mb-10">
            <h2 className="text-3xl font-bold mb-2">Welcome back!</h2>
            <p className="text-muted-foreground">Your dashboard - manage connections and discover new people.</p>
          </section>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg">Your Connections</CardTitle>
                <Button size="sm" variant="ghost" asChild>
                  <Link href="/connections"><Plus className="h-4 w-4 mr-1" /> View All</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">You have no saved connections yet.</p>
                <Button asChild>
                  <Link href="/discover"><Sparkles className="h-4 w-4 mr-2" /> Discover People</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg">Discover</CardTitle>
                <Button size="sm" variant="ghost" asChild>
                  <Link href="/discover"><ArrowRight className="h-4 w-4 mr-1" /> Explore</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Find people who share your interests.</p>
                <Button asChild variant="outline">
                  <Link href="/discover"><Users className="h-4 w-4 mr-2" /> Browse Profiles</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          <section>
            <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              <Button asChild variant="outline" className="h-auto py-4 flex flex-col items-start gap-2">
                <Link href="/onboarding">
                  <Sparkles className="h-6 w-6" />
                  <span>Complete Onboarding</span>
                  <p className="text-xs text-muted-foreground">Set up your profile and interests</p>
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-auto py-4 flex flex-col items-start gap-2">
                <Link href="/profile">
                  <User className="h-6 w-6" />
                  <span>Edit Profile</span>
                  <p className="text-xs text-muted-foreground">Update your information</p>
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-auto py-4 flex flex-col items-start gap-2">
                <Link href="/settings/privacy">
                  <Settings className="h-6 w-6" />
                  <span>Privacy Settings</span>
                  <p className="text-xs text-muted-foreground">Control your visibility</p>
                </Link>
              </Button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}