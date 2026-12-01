import { createServerSupabaseClient, getUser } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Sparkles, Users, ArrowRight, Settings, Plus, LogOut } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const user = await getUser();

  if (!user) {
    redirect('/login');
  }

  const supabase = createServerSupabaseClient();
  const { count: connectionsCount } = await supabase
    .from('connections')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id);

  const count = connectionsCount || 0;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="text-xl font-bold">
            CommonGround
          </Link>
          <nav className="flex items-center gap-4">
            <Link href="/discover" className="text-sm font-medium hover:underline">
              Discover
            </Link>
            <Link href="/connections" className="text-sm font-medium hover:underline">
              Connections
            </Link>
            <Link href="/settings" className="text-sm font-medium hover:underline inline-flex items-center">
              <Settings className="h-4 w-4 mr-1" /> Settings
            </Link>
            <form action="/api/auth/signout" method="POST">
              <Button variant="ghost" size="sm" type="submit">
                <LogOut className="h-4 w-4 mr-1" /> Sign Out
              </Button>
            </form>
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
                <p className="text-muted-foreground mb-4">
                  {count === 0
                    ? 'You have no saved connections yet.'
                    : `You have ${count} saved ${count === 1 ? 'connection' : 'connections'}.`}
                </p>
                <Button asChild>
                  <Link href={count === 0 ? '/discover' : '/connections'}>
                    <Sparkles className="h-4 w-4 mr-2" />
                    {count === 0 ? 'Discover People' : 'Manage Connections'}
                  </Link>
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
