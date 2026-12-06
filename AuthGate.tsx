import { useState, type ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AppLogo, type LogoId } from "@/components/AppLogo";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { LogOut, ShieldCheck } from "lucide-react";

export interface Account {
  userId: string;
  password: string;
  name: string;
}

interface AuthGateProps {
  account: Account | null;
  onSignIn: (account: Account) => void;
  onSignOut: () => void;
  onNameChange: (name: string) => void;
  logo: LogoId;
  children: ReactNode;
}

export function AuthGate({
  account,
  onSignIn,
  onSignOut,
  onNameChange,
  logo,
  children,
}: AuthGateProps) {
  const [accounts, setAccounts] = useLocalStorage<Account[]>("m-accounts", []);
  const [mode, setMode] = useState<"signin" | "create">("signin");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  if (account) {
    return (
      <>
        <div className="border-b border-border bg-muted/30">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 text-xs text-muted-foreground sm:px-6">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              Signed in as <span className="font-medium text-foreground">{account.userId}</span>
            </span>
            <Button
              size="sm"
              variant="ghost"
              className="gap-2"
              onClick={() => {
                onSignOut();
                setUserId("");
                setPassword("");
                setError("");
              }}
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </Button>
          </div>
        </div>
        {children}
      </>
    );
  }

  const submit = () => {
    const id = userId.trim();
    if (!id || !password) {
      setError("Enter a user ID and password.");
      return;
    }
    if (mode === "create") {
      if (password.length < 4) {
        setError("Password must be at least 4 characters.");
        return;
      }
      if (accounts.some((a) => a.userId.toLowerCase() === id.toLowerCase())) {
        setError("That user ID already exists.");
        return;
      }
      const created: Account = { userId: id, password, name: name.trim() || id };
      setAccounts((prev) => [...prev, created]);
      onNameChange(created.name);
      onSignIn(created);
      return;
    }
    const found = accounts.find(
      (a) => a.userId.toLowerCase() === id.toLowerCase() && a.password === password
    );
    if (!found) {
      setError("Incorrect user ID or password.");
      return;
    }
    onNameChange(found.name);
    onSignIn(found);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/15 via-background to-primary/5 px-4 py-10">
      <Card className="w-full max-w-md rounded-2xl shadow-md">
        <CardHeader className="space-y-3 pb-4">
          <div className="flex items-center gap-3">
            <AppLogo size="lg" logo={logo} />
            <div>
              <CardTitle className="font-serif text-2xl">Momentum</CardTitle>
              <p className="text-sm text-muted-foreground">
                {mode === "signin" ? "Welcome back — sign in to continue." : "Create your study account."}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-muted p-1">
            <Button
              variant={mode === "signin" ? "default" : "ghost"}
              className="rounded-lg"
              onClick={() => {
                setMode("signin");
                setError("");
              }}
            >
              Sign in
            </Button>
            <Button
              variant={mode === "create" ? "default" : "ghost"}
              className="rounded-lg"
              onClick={() => {
                setMode("create");
                setError("");
              }}
            >
              Create account
            </Button>
          </div>

          {mode === "create" && (
            <div className="space-y-2">
              <Label htmlFor="auth-name" className="text-xs uppercase tracking-wide text-muted-foreground">
                Display name
              </Label>
              <Input
                id="auth-name"
                value={name}
                placeholder="e.g. Aria"
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="auth-id" className="text-xs uppercase tracking-wide text-muted-foreground">
              User ID
            </Label>
            <Input
              id="auth-id"
              value={userId}
              placeholder="your-id"
              onChange={(e) => setUserId(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="auth-pass" className="text-xs uppercase tracking-wide text-muted-foreground">
              Password
            </Label>
            <Input
              id="auth-pass"
              type="password"
              value={password}
              placeholder="••••••"
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
            />
          </div>

          {error && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          )}

          <Button className="w-full" onClick={submit}>
            {mode === "signin" ? "Sign in" : "Create account"}
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            Accounts are stored locally in your browser.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}