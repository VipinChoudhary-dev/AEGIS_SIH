import { AegisLogo } from "@/components/icons";
import { LoginForm } from "@/components/login-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center animated-gradient px-4">
      <Card className="w-full max-w-sm bg-black/30 backdrop-blur-lg border-white/20">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
             <AegisLogo className="h-16 w-16 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold tracking-tight">Aegis Demo</CardTitle>
          <CardDescription>
            Enter a username to access the safety dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
    </div>
  );
}
