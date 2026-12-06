import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Play, Pause, RotateCcw, Timer, AlarmClock, Flag } from "lucide-react";

function fmt(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const base = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return h > 0 ? `${String(h).padStart(2, "0")}:${base}` : base;
}

function fmtHundredths(ms: number) {
  const total = Math.max(0, ms);
  const m = Math.floor(total / 60000);
  const s = Math.floor((total % 60000) / 1000);
  const cs = Math.floor((total % 1000) / 10);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
}

function Stopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const startRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    startRef.current = Date.now() - elapsed;
    const id = setInterval(() => setElapsed(Date.now() - startRef.current), 31);
    return () => clearInterval(id);
  }, [running]);

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Timer className="h-4 w-4" />
          </span>
          Stopwatch
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="font-display text-4xl font-bold tabular-nums text-primary sm:text-5xl">
          {fmtHundredths(elapsed)}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button className="gap-2" onClick={() => setRunning((r) => !r)}>
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? "Pause" : "Start"}
          </Button>
          <Button
            variant="outline"
            className="gap-2"
            disabled={!running && elapsed === 0}
            onClick={() => setLaps((l) => [elapsed, ...l])}
          >
            <Flag className="h-4 w-4" />
            Lap
          </Button>
          <Button
            variant="ghost"
            className="gap-2"
            onClick={() => {
              setRunning(false);
              setElapsed(0);
              setLaps([]);
            }}
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>
        {laps.length > 0 && (
          <div className="max-h-40 space-y-1 overflow-y-auto rounded-xl border border-border bg-muted/20 p-2">
            {laps.map((lap, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-lg px-3 py-1.5 text-sm odd:bg-background/60"
              >
                <span className="text-muted-foreground">Lap {laps.length - i}</span>
                <span className="font-display tabular-nums">{fmtHundredths(lap)}</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function TimerCard() {
  const [minutes, setMinutes] = useState(25);
  const [remaining, setRemaining] = useState(25 * 60000);
  const [running, setRunning] = useState(false);
  const endRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    endRef.current = Date.now() + remaining;
    const id = setInterval(() => {
      const left = endRef.current - Date.now();
      if (left <= 0) {
        setRemaining(0);
        setRunning(false);
      } else {
        setRemaining(left);
      }
    }, 250);
    return () => clearInterval(id);
  }, [running]);

  const total = minutes * 60000;
  const pct = total > 0 ? Math.min(100, ((total - remaining) / total) * 100) : 0;

  const setPreset = (m: number) => {
    setRunning(false);
    setMinutes(m);
    setRemaining(m * 60000);
  };

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <AlarmClock className="h-4 w-4" />
          </span>
          Timer
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="font-display text-4xl font-bold tabular-nums text-primary sm:text-5xl">
          {fmt(remaining)}
        </p>
        <Progress value={pct} className="h-2" />
        <div className="flex flex-wrap gap-2">
          {[5, 15, 25, 45].map((m) => (
            <Button
              key={m}
              size="sm"
              variant={minutes === m ? "default" : "outline"}
              onClick={() => setPreset(m)}
            >
              {m}m
            </Button>
          ))}
        </div>
        <div className="flex items-end gap-3">
          <div className="w-28 space-y-2">
            <Label htmlFor="timer-min" className="text-xs uppercase tracking-wide text-muted-foreground">
              Minutes
            </Label>
            <Input
              id="timer-min"
              type="number"
              min={1}
              max={180}
              value={minutes}
              onChange={(e) => {
                const v = Math.max(1, Math.min(180, Number(e.target.value) || 1));
                setPreset(v);
              }}
            />
          </div>
          <Button className="gap-2" onClick={() => setRunning((r) => !r)}>
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? "Pause" : "Start"}
          </Button>
          <Button variant="ghost" className="gap-2" onClick={() => setPreset(minutes)}>
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>
        {remaining === 0 && (
          <Badge className="bg-primary/15 text-primary">Time's up — take a breath.</Badge>
        )}
      </CardContent>
    </Card>
  );
}

export function FocusTab() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Stopwatch />
      <TimerCard />
    </div>
  );
}