import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Shield, Loader2 } from 'lucide-react';
import { Alert, AlertDescription } from '../components/ui/alert';

function LoginScreen() {
    const { login, loginStatus, loginError } = useInternetIdentity();

    const isLoggingIn = loginStatus === 'logging-in';
    const isError = loginStatus === 'loginError';

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-background to-muted/30 px-4">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center space-y-4">
                    <img
                        src="/assets/generated/9-sea-bank-wordmark.dim_1200x300.png"
                        alt="9 Sea Bank"
                        className="mx-auto h-12 w-auto"
                    />
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight">Welcome to 9 Sea Bank</h1>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Secure banking powered by Internet Computer
                        </p>
                    </div>
                </div>

                <Card className="shadow-lg">
                    <CardHeader className="space-y-1">
                        <CardTitle className="text-2xl">Sign In</CardTitle>
                        <CardDescription>
                            Sign in securely using Internet Identity to access your account
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {isError && loginError && (
                            <Alert variant="destructive">
                                <AlertDescription>{loginError.message}</AlertDescription>
                            </Alert>
                        )}

                        <Button
                            onClick={login}
                            disabled={isLoggingIn}
                            className="w-full gap-2"
                            size="lg"
                        >
                            {isLoggingIn ? (
                                <>
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                    Connecting...
                                </>
                            ) : (
                                <>
                                    <Shield className="h-5 w-5" />
                                    Sign In with Internet Identity
                                </>
                            )}
                        </Button>

                        <div className="space-y-2 rounded-lg bg-muted/50 p-4">
                            <h3 className="text-sm font-medium">What is Internet Identity?</h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                Internet Identity is a secure, privacy-preserving authentication system
                                built on blockchain technology. Your credentials never leave your device.
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <p className="text-center text-xs text-muted-foreground">
                    By signing in, you agree to our Terms of Service and Privacy Policy
                </p>
            </div>
        </div>
    );
}

export default LoginScreen;
