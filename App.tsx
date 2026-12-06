import { useEffect, useMemo } from "react";
import { AppLogo, type LogoId } from "@/components/AppLogo";
import { AuthGate, type Account } from "@/components/AuthGate";
import { ClockTab } from "@/components/ClockTab";
import { StudyTrackerTab } from "@/components/StudyTrackerTab";
import { FocusTab } from "@/components/FocusTab";
import { MusicTab } from "@/components/MusicTab";
import { SettingsTab } from "@/components/SettingsTab";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  BookOpen,
  Timer,
  Music,
  Settings as SettingsIcon,
  Sparkles,
} from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { QUOTES, getDailyQuoteIndex } from "@/lib/quotes";
import { applyTheme, type ThemeId } from "@/lib/themes";

export default function App() {
  const [account, setAccount] = useLocalStorage<Account | null>("m-account", null);
  const [name, setName] = useLocalStorage<string>("m-name", "");
  const [theme, setTheme] = useLocalStorage<ThemeId>("m-theme", "forest");
  const [mode, setMode] = useLocalStorage<"light" | "dark">("m-mode", "light");
  const [logo, setLogo] = useLocalStorage<LogoId>("m-logo", "paw");

  useEffect(() => {
    applyTheme(theme, mode);
  }, [theme, mode]);

  const quote = useMemo(() => {
    const idx = getDailyQuoteIndex(QUOTES.length);
    return QUOTES[idx];
  }, []);

  const greeting = name.trim() ? `Welcome back, ${name.trim()}` : "Welcome back, scholar";

  return (
    <AuthGate
      account={account}
      onSignIn={setAccount}
      onSignOut={() => setAccount(null)}
      onNameChange={setName}
      logo={logo}
    >
      <header className="border-b border-border bg-gradient-to-r from-primary/15 via-primary/5 to-transparent">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <AppLogo size="lg" logo={logo} />
            <div>
              <h1 className="font-serif text-2xl font-bold leading-tight sm:text-3xl">
                Momentum
              </h1>
              <p className="text-sm text-muted-foreground">{greeting}</p>
            </div>
          </div>
          <Badge
            variant="secondary"
            className="w-fit gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-primary"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="max-w-xs truncate italic">{quote}</span>
          </Badge>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <Tabs defaultValue="clock" className="w-full">
          <TabsList className="mb-6 grid w-full grid-cols-2 gap-1 rounded-xl bg-muted p-1 sm:grid-cols-5">
            <TabsTrigger value="clock" className="gap-2 rounded-lg">
              <Clock className="h-4 w-4" />
              Time
            </TabsTrigger>
            <TabsTrigger value="study" className="gap-2 rounded-lg">
              <BookOpen className="h-4 w-4" />
              Study
            </TabsTrigger>
            <TabsTrigger value="focus" className="gap-2 rounded-lg">
              <Timer className="h-4 w-4" />
              Focus
            </TabsTrigger>
            <TabsTrigger value="music" className="gap-2 rounded-lg">
              <Music className="h-4 w-4" />
              Music
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2 rounded-lg">
              <SettingsIcon className="h-4 w-4" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="clock">
            <ClockTab />
          </TabsContent>
          <TabsContent value="study">
            <StudyTrackerTab />
          </TabsContent>
          <TabsContent value="focus">
            <FocusTab />
          </TabsContent>
          <TabsContent value="music">
            <MusicTab />
          </TabsContent>
          <TabsContent value="settings">
            <SettingsTab
              name={name}
              onNameChange={setName}
              theme={theme}
              onThemeChange={setTheme}
              mode={mode}
              onModeChange={setMode}
              logo={logo}
              onLogoChange={setLogo}
            />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="border-t border-border py-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 text-xs text-muted-foreground sm:px-6">
          <span className="flex items-center gap-2">
            <AppLogo size="sm" logo={logo} />
            Momentum
          </span>
          <span>Built for deep focus.</span>
        </div>
      </footer>
    </AuthGate>
  );
}