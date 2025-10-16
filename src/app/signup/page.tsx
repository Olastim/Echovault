'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Wallet } from 'lucide-react';
import Link from 'next/link';
import { initiateSocialSignIn } from '@/firebase/auth/social-signin';
import { useAuth } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useUser } from '@/firebase';


const GoogleIcon = () => (
    <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
        <path fill="currentColor" d="M488 261.8C488 403.3 381.5 512 244 512S0 403.3 0 261.8 106.5 11.58 244 11.58c70.21 0 129.4 28.34 174.4 73.47l-60.83 58.64C324.9 111.4 289.1 90.41 244 90.41c-66.23 0-120.3 54.07-120.3 120.3s54.07 120.3 120.3 120.3c72.17 0 108.9-42.54 113.5-64.82H244v-75.39h236.2c2.438 12.91 3.844 26.62 3.844 41.28z"></path>
    </svg>
)

const TwitterIcon = () => (
    <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
        <path fill="currentColor" d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"></path>
    </svg>
)


export default function SignupPage() {
  const auth = useAuth();
  const router = useRouter();
  const { user, isUserLoading } = useUser();

  const handleSignIn = (provider: 'google' | 'twitter') => {
    initiateSocialSignIn(auth, provider);
  };

  useEffect(() => {
    if (!isUserLoading && user) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-14rem)] py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Create Your Account</CardTitle>
          <CardDescription>Join EchoVault and start preserving your digital voice.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-center text-muted-foreground">The easiest way to get started is with a social account. We'll create a secure wallet for you automatically.</p>
          <Button variant="outline" className="w-full" onClick={() => handleSignIn('google')}>
            <GoogleIcon />
            Continue with Google
          </Button>
          <Button variant="outline" className="w-full" onClick={() => handleSignIn('twitter')}>
            <TwitterIcon />
            Continue with X
          </Button>
          <div className="relative">
            <Separator />
            <span className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 bg-card px-2 text-xs text-muted-foreground">OR</span>
          </div>
          <Button className="w-full">
            <Wallet className="mr-2 h-4 w-4" />
            Connect Existing Wallet
          </Button>
        </CardContent>
        <CardFooter className="justify-center">
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="font-semibold text-primary hover:underline">
              Log in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
