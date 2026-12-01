'use client';

import { useState } from 'react';
import { exportUserData, deleteAccount } from '@/lib/account/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Loader2, Download, Trash2, AlertTriangle, FileJson, UserX } from 'lucide-react';
import { saveAs } from 'file-saver';

export default function AccountSettingsPage() {
  const [isExporting, setIsExporting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  async function handleExport() {
    setIsExporting(true);
    try {
      const res = await fetch('/api/export', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        const blob = new Blob([JSON.stringify(data.data, null, 2)], { type: 'application/json' });
        saveAs(blob, `commonground-export-${new Date().toISOString().split('T')[0]}.json`);
        toast.success('Data exported successfully');
      } else {
        toast.error('Failed to export data');
      }
    } catch {
      toast.error('Failed to export data');
    } finally {
      setIsExporting(false);
    }
  }

  async function handleDelete() {
    if (deleteConfirmation !== 'DELETE') {
      toast.error('Please type "DELETE" to confirm');
      return;
    }

    setIsDeleting(true);
    try {
      const res = await fetch('/api/delete', { method: 'POST' });
      if (res.ok) {
        toast.success('Account deleted');
        window.location.href = '/';
      } else {
        const data = await res.json();
        toast.error(data.error || 'Failed to delete account');
      }
    } catch {
      toast.error('Failed to delete account');
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">CommonGround</h1>
          <nav className="flex items-center gap-4">
            <a href="/dashboard" className="text-sm font-medium hover:underline">Dashboard</a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-10 max-w-3xl">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Account Settings</h2>
          <p className="text-muted-foreground">Manage your account data and preferences.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileJson className="h-5 w-5" /> Export Data
            </CardTitle>
            <CardDescription>Download a copy of all your data in JSON format.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Your export will include: profile information, interests, saved connections, preferences, and consent history.
                Authentication credentials and session tokens are never included.
              </p>
              <Button onClick={handleExport} loading={isExporting}>
                <Download className="h-4 w-4 mr-2" /> Export My Data
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-destructive/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" /> Delete Account
            </CardTitle>
            <CardDescription>Permanently delete your account and all associated data.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                <h4 className="font-medium text-destructive mb-2">This action is irreversible</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Your profile and all personal information will be permanently deleted</li>
                  <li>• All saved connections will be removed</li>
                  <li>• Your interests and preferences will be deleted</li>
                  <li>• Your consent history will be removed</li>
                  <li>• You will be signed out of all sessions</li>
                  <li>• This cannot be undone</li>
                </ul>
              </div>

              <div>
                <Label htmlFor="delete-confirmation">Type "DELETE" to confirm</Label>
                <Input
                  id="delete-confirmation"
                  value={deleteConfirmation}
                  onChange={(e) => setDeleteConfirmation(e.target.value)}
                  placeholder="DELETE"
                  className="font-mono"
                />
              </div>

              <Button
                variant="destructive"
                onClick={() => setShowDeleteConfirm(true)}
                disabled={deleteConfirmation !== 'DELETE'}
              >
                <Trash2 className="h-4 w-4 mr-2" /> Delete My Account
              </Button>
            </div>
          </CardContent>
        </Card>

        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-md border-destructive">
              <CardHeader>
                <CardTitle className="text-destructive">Confirm Account Deletion</CardTitle>
                <CardDescription>This will permanently delete your account. Are you sure?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-4">
                  <Button variant="outline" className="flex-1" onClick={() => setShowDeleteConfirm(false)}>
                    Cancel
                  </Button>
                  <Button variant="destructive" className="flex-1" onClick={handleDelete} loading={isDeleting}>
                    <UserX className="h-4 w-4 mr-2" /> Yes, Delete My Account
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}