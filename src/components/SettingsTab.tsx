import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { THEMES, type ThemeId } from "@/lib/themes";
import { AppLogo, LOGO_OPTIONS, type LogoId } from "@/components/AppLogo";
import { cn } from "@/lib/utils";
import { Check, Moon, Palette, Shapes, Sun, User } from "lucide-react";

interface SettingsTabProps {
  name: string;
  onNameChange: (value: string) => void;
  theme: ThemeId;
  onThemeChange: (value: ThemeId) => void;
  mode: "light" | "dark";
  onModeChange: (value: "light" | "dark") => void;
  logo: LogoId;
  onLogoChange: (value: LogoId) => void;
}

export function SettingsTab({
  name,
  onNameChange,
  theme,
  onThemeChange,
  mode,
  onModeChange,
  logo,
  onLogoChange,
}: SettingsTabProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="rounded-2xl shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <User className="h-4 w-4" />
            </span>
            Personalise
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Label htmlFor="display-name" className="text-xs uppercase tracking-wide text-muted-foreground">
            Your name
          </Label>
          <Input
            id="display-name"
            value={name}
            placeholder="e.g. Aria"
            onChange={(e) => onNameChange(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            Used in your greeting and daily motivation.
          </p>
        </CardContent>
      </Card>

      <Card className="rounded-2xl shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
              {mode === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </span>
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant={mode === "light" ? "default" : "outline"}
              className="gap-2"
              onClick={() => onModeChange("light")}
            >
              <Sun className="h-4 w-4" />
              Light
            </Button>
            <Button
              variant={mode === "dark" ? "default" : "outline"}
              className="gap-2"
              onClick={() => onModeChange("dark")}
            >
              <Moon className="h-4 w-4" />
              Dark
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Currently using <span className="font-medium">{mode}</span> mode.
          </p>
        </CardContent>
      </Card>

      <Card className="rounded-2xl shadow-sm lg:col-span-2">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Shapes className="h-4 w-4" />
            </span>
            Logo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {LOGO_OPTIONS.map((opt) => {
              const active = opt.id === logo;
              return (
                <button
                  key={opt.id}
                  onClick={() => onLogoChange(opt.id)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-xl border px-3 py-4 transition",
                    active
                      ? "border-primary bg-primary/10 shadow-sm"
                      : "border-border bg-card hover:border-primary/40 hover:bg-muted/40"
                  )}
                >
                  <AppLogo size="lg" logo={opt.id} />
                  <span className="text-xs font-medium">{opt.label}</span>
                  {active && (
                    <Badge className="gap-1 bg-primary/15 text-primary">
                      <Check className="h-3 w-3" />
                      Active
                    </Badge>
                  )}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl shadow-sm lg:col-span-2">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Palette className="h-4 w-4" />
            </span>
            Colour theme
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {THEMES.map((t) => {
              const active = t.id === theme;
              return (
                <button
                  key={t.id}
                  onClick={() => onThemeChange(t.id)}
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition",
                    active
                      ? "border-primary bg-primary/10 shadow-sm"
                      : "border-border bg-card hover:border-primary/40 hover:bg-muted/40"
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className="h-8 w-8 rounded-lg border border-border"
                      style={{ backgroundColor: t.swatch }}
                    />
                    <span className="font-medium">{t.label}</span>
                  </span>
                  {active && (
                    <Badge className="gap-1 bg-primary/15 text-primary">
                      <Check className="h-3 w-3" />
                      Active
                    </Badge>
                  )}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}