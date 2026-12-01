import Link from 'next/link';
import { getUser } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Lock, UserCog } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function SettingsPage() {
  const user = await getUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Settings</h2>
          <p className="text-muted-foreground">Manage your privacy, security, and account data.</p>
        </div>

        <div className="grid gap-4">
          <Link href="/settings/privacy">
            <Card className="transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-glow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" /> Privacy Settings
                </CardTitle>
                <CardDescription>Control discovery visibility, AI personalization, and analytics consent.</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/settings/security">
            <Card className="transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-glow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="h-5 w-5" /> Security Settings
                </CardTitle>
                <CardDescription>Manage email verification, password, and active sessions.</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/settings/account">
            <Card className="transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-glow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserCog className="h-5 w-5" /> Account Data
                </CardTitle>
                <CardDescription>Export your personal data or permanently delete your account.</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
    </main>
  );
}
