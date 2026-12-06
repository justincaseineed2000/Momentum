import { useMemo, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  BookOpen,
  Plus,
  Trash2,
  Upload,
  Play,
  CheckCircle2,
  Clock,
  ChevronDown,
  ChevronRight,
  Pencil,
  Check,
  X,
} from "lucide-react";

export interface Tracker {
  id: string;
  label: string;
  done: boolean;
  startedAt: string | null;
  completedAt: string | null;
}

export interface Chapter {
  id: string;
  name: string;
  trackers: Tracker[];
}

export interface Subject {
  id: string;
  name: string;
  chapters: Chapter[];
}

const DEFAULT_TRACKERS = ["Class", "Revision", "Practice"];

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function makeTrackers(labels: string[]): Tracker[] {
  return labels.map((label) => ({
    id: uid(),
    label,
    done: false,
    startedAt: null,
    completedAt: null,
  }));
}

function durationLabel(startedAt: string | null, completedAt: string | null) {
  if (!startedAt) return null;
  const end = completedAt ? new Date(completedAt).getTime() : Date.now();
  const ms = end - new Date(startedAt).getTime();
  if (ms < 0) return null;
  const days = Math.floor(ms / 86400000);
  const hours = Math.floor((ms % 86400000) / 3600000);
  const mins = Math.floor((ms % 3600000) / 60000);
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${mins}m`;
}

function stamp(iso: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function chapterProgress(ch: Chapter) {
  if (ch.trackers.length === 0) return 0;
  const done = ch.trackers.filter((t) => t.done).length;
  return Math.round((done / ch.trackers.length) * 100);
}

function subjectProgress(s: Subject) {
  const total = s.chapters.reduce((acc, c) => acc + c.trackers.length, 0);
  if (total === 0) return 0;
  const done = s.chapters.reduce(
    (acc, c) => acc + c.trackers.filter((t) => t.done).length,
    0
  );
  return Math.round((done / total) * 100);
}

export function StudyTrackerTab() {
  const [subjects, setSubjects] = useLocalStorage<Subject[]>("m-subjects", []);
  const [newSubject, setNewSubject] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [chapterDrafts, setChapterDrafts] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const fileRef = useRef<HTMLInputElement | null>(null);

  const overall = useMemo(() => {
    const total = subjects.reduce(
      (acc, s) => acc + s.chapters.reduce((a, c) => a + c.trackers.length, 0),
      0
    );
    if (total === 0) return 0;
    const done = subjects.reduce(
      (acc, s) =>
        acc +
        s.chapters.reduce((a, c) => a + c.trackers.filter((t) => t.done).length, 0),
      0
    );
    return Math.round((done / total) * 100);
  }, [subjects]);

  const addSubject = () => {
    const name = newSubject.trim();
    if (!name) return;
    const s: Subject = { id: uid(), name, chapters: [] };
    setSubjects((prev) => [...prev, s]);
    setExpanded((e) => ({ ...e, [s.id]: true }));
    setNewSubject("");
  };

  const removeSubject = (id: string) =>
    setSubjects((prev) => prev.filter((s) => s.id !== id));

  const addChapter = (subjectId: string) => {
    const name = (chapterDrafts[subjectId] ?? "").trim();
    if (!name) return;
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? {
              ...s,
              chapters: [
                ...s.chapters,
                { id: uid(), name, trackers: makeTrackers(DEFAULT_TRACKERS) },
              ],
            }
          : s
      )
    );
    setChapterDrafts((d) => ({ ...d, [subjectId]: "" }));
  };

  const removeChapter = (subjectId: string, chapterId: string) =>
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? { ...s, chapters: s.chapters.filter((c) => c.id !== chapterId) }
          : s
      )
    );

  const addTracker = (subjectId: string, chapterId: string, label: string) => {
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? {
              ...s,
              chapters: s.chapters.map((c) =>
                c.id === chapterId
                  ? {
                      ...c,
                      trackers: [
                        ...c.trackers,
                        {
                          id: uid(),
                          label,
                          done: false,
                          startedAt: null,
                          completedAt: null,
                        },
                      ],
                    }
                  : c
              ),
            }
          : s
      )
    );
  };

  const toggleTracker = (subjectId: string, chapterId: string, trackerId: string) => {
    const now = new Date().toISOString();
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? {
              ...s,
              chapters: s.chapters.map((c) =>
                c.id === chapterId
                  ? {
                      ...c,
                      trackers: c.trackers.map((t) => {
                        if (t.id !== trackerId) return t;
                        if (t.done) {
                          return { ...t, done: false, completedAt: null };
                        }
                        return {
                          ...t,
                          done: true,
                          startedAt: t.startedAt ?? now,
                          completedAt: now,
                        };
                      }),
                    }
                  : c
              ),
            }
          : s
      )
    );
  };

  const startTracker = (subjectId: string, chapterId: string, trackerId: string) => {
    const now = new Date().toISOString();
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? {
              ...s,
              chapters: s.chapters.map((c) =>
                c.id === chapterId
                  ? {
                      ...c,
                      trackers: c.trackers.map((t) =>
                        t.id === trackerId && !t.startedAt
                          ? { ...t, startedAt: now }
                          : t
                      ),
                    }
                  : c
              ),
            }
          : s
      )
    );
  };

  const renameChapter = (subjectId: string, chapterId: string) => {
    const value = editValue.trim();
    if (!value) return;
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? {
              ...s,
              chapters: s.chapters.map((c) =>
                c.id === chapterId ? { ...c, name: value } : c
              ),
            }
          : s
      )
    );
    setEditing(null);
  };

  const importCsv = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result ?? "");
      const rows = text
        .split(/\r?\n/)
        .map((r) => r.trim())
        .filter(Boolean);
      if (rows.length === 0) return;

      const parsed = rows.map((r) => r.split(/[,\t;]/).map((c) => c.trim()));
      const header = parsed[0].map((h) => h.toLowerCase());
      const hasHeader =
        header.includes("subject") || header.includes("chapter");
      const body = hasHeader ? parsed.slice(1) : parsed;

      const map = new Map<string, string[]>();
      body.forEach((cols) => {
        const subject = cols[0] || "Imported";
        const chapter = cols[1] || cols[0] || "Chapter";
        if (!map.has(subject)) map.set(subject, []);
        map.get(subject)!.push(chapter);
      });

      setSubjects((prev) => {
        const next = [...prev];
        map.forEach((chapters, subjectName) => {
          let existing = next.find(
            (s) => s.name.toLowerCase() === subjectName.toLowerCase()
          );
          if (!existing) {
            existing = { id: uid(), name: subjectName, chapters: [] };
            next.push(existing);
          }
          chapters.forEach((chName) => {
            existing!.chapters.push({
              id: uid(),
              name: chName,
              trackers: makeTrackers(DEFAULT_TRACKERS),
            });
          });
        });
        return next;
      });
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="rounded-2xl border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card shadow-sm sm:col-span-2">
          <CardContent className="flex items-center justify-between gap-4 p-6">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Overall completion
              </p>
              <p className="font-display text-4xl font-bold text-primary">{overall}%</p>
              <p className="text-sm text-muted-foreground">
                {subjects.length} subject{subjects.length === 1 ? "" : "s"} tracked
              </p>
            </div>
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <BookOpen className="h-7 w-7" />
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Import chapters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              variant="outline"
              className="w-full gap-2"
              onClick={() => fileRef.current?.click()}
            >
              <Upload className="h-4 w-4" />
              Upload CSV / Excel
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept=".csv,.txt,.tsv,text/csv"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) importCsv(f);
                e.target.value = "";
              }}
            />
            <p className="text-xs text-muted-foreground">
              Columns: <span className="font-medium">Subject, Chapter</span>. Export
              Excel as CSV first.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-2xl shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Add a subject</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row">
          <Input
            value={newSubject}
            placeholder="e.g. Organic Chemistry"
            onChange={(e) => setNewSubject(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addSubject()}
          />
          <Button className="gap-2 sm:w-40" onClick={addSubject}>
            <Plus className="h-4 w-4" />
            Add subject
          </Button>
        </CardContent>
      </Card>

      {subjects.length === 0 ? (
        <Card className="rounded-2xl border-dashed shadow-sm">
          <CardContent className="flex flex-col items-center gap-2 px-6 py-14 text-center">
            <BookOpen className="h-8 w-8 text-primary" />
            <p className="font-serif text-xl font-bold">No subjects yet</p>
            <p className="max-w-sm text-sm text-muted-foreground">
              Add a subject above, or import a CSV of chapters to get started fast.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {subjects.map((s) => {
            const sp = subjectProgress(s);
            const isOpen = expanded[s.id] ?? true;
            return (
              <Card key={s.id} className="rounded-2xl shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      className="flex items-center gap-2 text-left"
                      onClick={() =>
                        setExpanded((e) => ({ ...e, [s.id]: !isOpen }))
                      }
                    >
                      {isOpen ? (
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      )}
                      <CardTitle className="font-serif text-xl">{s.name}</CardTitle>
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        {sp}%
                      </Badge>
                    </button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => removeSubject(s.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <Progress value={sp} className="mt-3 h-2" />
                </CardHeader>

                {isOpen && (
                  <CardContent className="space-y-4">
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <Input
                        value={chapterDrafts[s.id] ?? ""}
                        placeholder="New chapter name"
                        onChange={(e) =>
                          setChapterDrafts((d) => ({ ...d, [s.id]: e.target.value }))
                        }
                        onKeyDown={(e) => e.key === "Enter" && addChapter(s.id)}
                      />
                      <Button
                        variant="outline"
                        className="gap-2 sm:w-40"
                        onClick={() => addChapter(s.id)}
                      >
                        <Plus className="h-4 w-4" />
                        Add chapter
                      </Button>
                    </div>

                    {s.chapters.length === 0 ? (
                      <p className="rounded-xl border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground">
                        No chapters yet.
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {s.chapters.map((c) => {
                          const cp = chapterProgress(c);
                          return (
                            <div
                              key={c.id}
                              className="rounded-xl border border-border bg-muted/20 p-4"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                {editing === c.id ? (
                                  <div className="flex flex-1 items-center gap-2">
                                    <Input
                                      value={editValue}
                                      onChange={(e) => setEditValue(e.target.value)}
                                      onKeyDown={(e) =>
                                        e.key === "Enter" && renameChapter(s.id, c.id)
                                      }
                                    />
                                    <Button
                                      size="icon"
                                      variant="ghost"
                                      onClick={() => renameChapter(s.id, c.id)}
                                    >
                                      <Check className="h-4 w-4" />
                                    </Button>
                                    <Button
                                      size="icon"
                                      variant="ghost"
                                      onClick={() => setEditing(null)}
                                    >
                                      <X className="h-4 w-4" />
                                    </Button>
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-2">
                                    <p className="font-medium">{c.name}</p>
                                    <Badge
                                      variant="secondary"
                                      className="bg-primary/10 text-primary"
                                    >
                                      {cp}%
                                    </Badge>
                                  </div>
                                )}
                                <div className="flex items-center gap-1">
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    onClick={() => {
                                      setEditing(c.id);
                                      setEditValue(c.name);
                                    }}
                                  >
                                    <Pencil className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    onClick={() => removeChapter(s.id, c.id)}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>

                              <div className="mt-3 space-y-2">
                                {c.trackers.map((t) => {
                                  const dur = durationLabel(t.startedAt, t.completedAt);
                                  return (
                                    <div
                                      key={t.id}
                                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 py-2"
                                    >
                                      <div className="flex items-center gap-2">
                                        <Button
                                          size="icon"
                                          variant={t.done ? "default" : "outline"}
                                          className="h-7 w-7"
                                          onClick={() =>
                                            toggleTracker(s.id, c.id, t.id)
                                          }
                                        >
                                          {t.done ? (
                                            <CheckCircle2 className="h-4 w-4" />
                                          ) : (
                                            <Play className="h-3.5 w-3.5" />
                                          )}
                                        </Button>
                                        <span className="text-sm font-medium">
                                          {t.label}
                                        </span>
                                      </div>
                                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                                        {!t.startedAt && (
                                          <button
                                            className="text-primary underline-offset-2 hover:underline"
                                            onClick={() =>
                                              startTracker(s.id, c.id, t.id)
                                            }
                                          >
                                            Start
                                          </button>
                                        )}
                                        <span className="flex items-center gap-1">
                                          <Clock className="h-3 w-3" />
                                          {stamp(t.startedAt)} → {stamp(t.completedAt)}
                                        </span>
                                        {dur && (
                                          <Badge
                                            variant="secondary"
                                            className="bg-primary/10 text-primary"
                                          >
                                            {dur}
                                          </Badge>
                                        )}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>

                              <div className="mt-3 flex flex-wrap gap-2">
                                {["Class", "Revision", "Practice", "Test"].map((label) => (
                                  <Button
                                    key={label}
                                    size="sm"
                                    variant="ghost"
                                    className="gap-1 text-xs"
                                    onClick={() => addTracker(s.id, c.id, label)}
                                  >
                                    <Plus className="h-3 w-3" />
                                    {label}
                                  </Button>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}