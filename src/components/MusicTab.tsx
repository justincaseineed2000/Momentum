import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Music, Pause, Play, Plus, Trash2, Volume2 } from "lucide-react";

interface Track {
  id: string;
  title: string;
  url: string;
  local: boolean;
}

const BUILT_IN: Track[] = [
  { id: "t1", title: "Rain on Window", url: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3?filename=rain-and-thunder-16705.mp3", local: false },
  { id: "t2", title: "Soft Piano", url: "https://cdn.pixabay.com/download/audio/2021/11/25/audio_00fa5593f3.mp3?filename=lofi-study-112191.mp3", local: false },
  { id: "t3", title: "Deep Focus", url: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-chill-medium-version-159456.mp3", local: false },
  { id: "t4", title: "Forest Ambience", url: "https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0c6ff1bab.mp3?filename=forest-ambience-114371.mp3", local: false },
  { id: "t5", title: "Ocean Waves", url: "https://cdn.pixabay.com/download/audio/2021/09/06/audio_2b1f4a3f2c.mp3?filename=ocean-waves-112906.mp3", local: false },
  { id: "t6", title: "Night Study", url: "https://cdn.pixabay.com/download/audio/2022/10/25/audio_946bc1e0a3.mp3?filename=chill-abstract-intention-12099.mp3", local: false },
  { id: "t7", title: "Calm Guitar", url: "https://cdn.pixabay.com/download/audio/2022/03/10/audio_2c1e6b2f1a.mp3?filename=relaxing-145038.mp3", local: false },
  { id: "t8", title: "Cafe Murmur", url: "https://cdn.pixabay.com/download/audio/2022/08/02/audio_2f4b1c3d5e.mp3?filename=cafe-ambience-117395.mp3", local: false },
  { id: "t9", title: "Gentle Stream", url: "https://cdn.pixabay.com/download/audio/2021/08/09/audio_9f1c2b3a4d.mp3?filename=stream-ambience-112907.mp3", local: false },
  { id: "t10", title: "Ambient Drift", url: "https://cdn.pixabay.com/download/audio/2022/06/07/audio_3a4b5c6d7e.mp3?filename=ambient-piano-114371.mp3", local: false },
  { id: "t11", title: "Slow Lo-Fi", url: "https://cdn.pixabay.com/download/audio/2022/09/12/audio_4b5c6d7e8f.mp3?filename=lofi-slow-112191.mp3", local: false },
  { id: "t12", title: "Soft Synth", url: "https://cdn.pixabay.com/download/audio/2022/11/03/audio_5c6d7e8f9a.mp3?filename=synth-ambient-12099.mp3", local: false },
  { id: "t13", title: "Morning Birds", url: "https://cdn.pixabay.com/download/audio/2022/02/14/audio_6d7e8f9a0b.mp3?filename=birds-ambience-114371.mp3", local: false },
  { id: "t14", title: "Quiet Library", url: "https://cdn.pixabay.com/download/audio/2022/04/21/audio_7e8f9a0b1c.mp3?filename=library-ambience-117395.mp3", local: false },
  { id: "t15", title: "Evening Calm", url: "https://cdn.pixabay.com/download/audio/2022/07/30/audio_8f9a0b1c2d.mp3?filename=calm-evening-145038.mp3", local: false },
];

export function MusicTab() {
  const [custom, setCustom] = useLocalStorage<Track[]>("m-music", []);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(60);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const tracks = [...BUILT_IN, ...custom];
  const current = tracks.find((t) => t.id === currentId) ?? null;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume / 100;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !current) return;
    audio.src = current.url;
    if (playing) {
      audio.play().catch(() => setPlaying(false));
    }
  }, [currentId]);

  const toggle = (track: Track) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (currentId === track.id && playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    if (currentId !== track.id) {
      setCurrentId(track.id);
      audio.src = track.url;
    }
    audio.volume = volume / 100;
    audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };

  const addLocal = (files: FileList) => {
    const added: Track[] = Array.from(files).map((f) => ({
      id: Math.random().toString(36).slice(2, 10),
      title: f.name.replace(/\.[^.]+$/, ""),
      url: URL.createObjectURL(f),
      local: true,
    }));
    setCustom((prev) => [...prev, ...added]);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="rounded-2xl border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card shadow-sm lg:col-span-1">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Music className="h-4 w-4" />
            </span>
            Now playing
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-xl border border-border bg-background/70 px-4 py-5">
            <p className="font-serif text-xl font-bold">
              {current ? current.title : "Nothing selected"}
            </p>
            <p className="text-sm text-muted-foreground">
              {current ? (current.local ? "Local file" : "Built-in track") : "Pick a track to begin"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Volume2 className="h-4 w-4 text-muted-foreground" />
            <Slider
              value={[volume]}
              max={100}
              step={1}
              onValueChange={(v) => setVolume(v[0] ?? 0)}
            />
            <span className="w-10 text-right text-sm tabular-nums text-muted-foreground">
              {volume}
            </span>
          </div>
          <Button
            variant="outline"
            className="w-full gap-2"
            onClick={() => fileRef.current?.click()}
          >
            <Plus className="h-4 w-4" />
            Add local music
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="audio/*"
            multiple
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.length) addLocal(e.target.files);
              e.target.value = "";
            }}
          />
          <audio ref={audioRef} loop />
        </CardContent>
      </Card>

      <Card className="rounded-2xl shadow-sm lg:col-span-2">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Library</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {tracks.map((t) => {
            const active = t.id === currentId;
            return (
              <div
                key={t.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Button
                    size="icon"
                    variant={active && playing ? "default" : "outline"}
                    className="h-8 w-8 shrink-0"
                    onClick={() => toggle(t)}
                  >
                    {active && playing ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </Button>
                  <div className="min-w-0">
                    <p className="truncate font-medium">{t.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {t.local ? "Local file" : "Built-in"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {active && (
                    <Badge className="bg-primary/15 text-primary">
                      {playing ? "Playing" : "Paused"}
                    </Badge>
                  )}
                  {t.local && (
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() =>
                        setCustom((prev) => prev.filter((x) => x.id !== t.id))
                      }
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}