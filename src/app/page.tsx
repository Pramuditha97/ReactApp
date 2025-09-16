import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Logo from '@/components/logo';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-muted/40">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
           <div className="flex justify-center items-center gap-2 mb-4">
             <Logo className="h-8 w-8 text-primary" />
             <h1 className="text-3xl font-bold font-headline text-primary">FieldFlow</h1>
           </div>
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>
            Select your role to access your portal.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Button asChild className="w-full">
              <Link href="/dashboard">Login as Admin</Link>
            </Button>
            <Button asChild variant="secondary" className="w-full">
              <Link href="/technician/dashboard">Login as Technician</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
