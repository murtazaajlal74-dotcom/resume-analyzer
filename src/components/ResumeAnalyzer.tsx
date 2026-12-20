"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import { analyzeResume, matchJob, type Analysis, type CareerMatch, type JobMatch } from "@/lib/analyze";
import { extractText } from "@/lib/parse";
import { SAMPLE_RESUME } from "@/lib/sample";
import { SKILL_CATEGORIES, SKILLS } from "@/lib/skills";
import { CAREERS } from "@/lib/careers";

type Mode = "upload" | "paste";

export default function ResumeAnalyzer() {
  const [mode, setMode] = useState<Mode>("upload");
  const [text, setText] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const run = useCallback((resumeText: string) => {
    if (resumeText.trim().split(/\s+/).length < 30) {
      setError("That doesn't look like a full resume. Please provide at least a few lines of text.");
      return;
    }
    setError(null);
    setAnalysis(analyzeResume(resumeText));
    setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }, []);

  const handleFile = useCallback(
    async (file: File) => {
      setLoading(true);
      setError(null);
      setFileName(file.name);
      try {
        const extracted = await extractText(file);
        if (!extracted.trim()) throw new Error("No text could be read from this file. If it is a scanned image, paste the text instead.");
        setText(extracted);
        run(extracted);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Could not read this file.");
      } finally {
        setLoading(false);
      }
    },
    [run],
  );

  const reset = () => {
    setAnalysis(null);
    setText("");
    setFileName(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 sm:px-6">
      {/* Header */}
      <header className="flex items-center justify-between py-6 print:hidden">
        <div className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-600 text-white">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
              <path d="M14 3v5h5M9 13h6M9 17h4" />
            </svg>
          </div>
          <span className="font-semibold tracking-tight">CareerLens</span>
        </div>
        <span className="hidden text-sm text-slate-500 sm:block">Your resume never leaves your browser</span>
      </header>

      {/* Hero + input */}
      <section className="grid gap-10 py-8 lg:grid-cols-[1fr_1.1fr] lg:items-center print:hidden">
        <div>
          <p className="mb-3 text-sm font-medium text-indigo-600">Resume Analyzer &amp; Career Recommendation System</p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Know how strong your resume is, and where it can take you.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-600">
            Upload your resume to get an instant score, the skills we detect, concrete improvements, and the career paths
            that fit you best, with the skills you still need for each.
          </p>
          <ul className="mt-6 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
            {["ATS-style resume score", `${SKILLS.length} skill families recognised`, `${CAREERS.length} career paths matched`, "Job description matching"].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <Check className="text-emerald-600" /> {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-4 inline-flex rounded-lg bg-slate-100 p-1 text-sm">
            {(["upload", "paste"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`rounded-md px-4 py-1.5 font-medium transition ${mode === m ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
              >
                {m === "upload" ? "Upload file" : "Paste text"}
              </button>
            ))}
          </div>

          {mode === "upload" ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                const f = e.dataTransfer.files[0];
                if (f) handleFile(f);
              }}
              onClick={() => inputRef.current?.click()}
              className={`flex h-56 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed text-center transition ${
                dragging ? "border-indigo-500 bg-indigo-50" : "border-slate-300 hover:border-indigo-400 hover:bg-slate-50"
              }`}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".pdf,.docx,.txt"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFile(f);
                  e.target.value = "";
                }}
              />
              {loading ? (
                <>
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
                  <p className="mt-3 text-sm text-slate-600">Reading {fileName}…</p>
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" className="h-10 w-10 text-indigo-500" fill="none" stroke="currentColor" strokeWidth={1.6}>
                    <path d="M12 16V4m0 0-4 4m4-4 4 4M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                  </svg>
                  <p className="mt-3 font-medium text-slate-800">{fileName ?? "Drop your resume here, or click to browse"}</p>
                  <p className="mt-1 text-sm text-slate-500">PDF, DOCX or TXT</p>
                </>
              )}
            </div>
          ) : (
            <div>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste the full text of your resume here…"
                className="h-56 w-full resize-none rounded-xl border border-slate-300 p-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
              <button
                onClick={() => run(text)}
                className="mt-3 w-full rounded-lg bg-indigo-600 py-2.5 font-medium text-white transition hover:bg-indigo-700"
              >
                Analyze resume
              </button>
            </div>
          )}

          {error && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

          <p className="mt-4 text-center text-sm text-slate-500">
            No resume handy?{" "}
            <button
              onClick={() => {
                setText(SAMPLE_RESUME);
                setFileName(null);
                setMode("paste");
                run(SAMPLE_RESUME);
              }}
              className="font-medium text-indigo-600 hover:underline"
            >
              Try a sample resume
            </button>
          </p>
        </div>
      </section>

      {analysis && (
        <div ref={resultsRef} className="scroll-mt-6 space-y-6 pt-6">
          <Results analysis={analysis} resumeText={text} onReset={reset} />
        </div>
      )}
    </div>
  );
}

// ---------------- Results ----------------

function Results({ analysis, resumeText, onReset }: { analysis: Analysis; resumeText: string; onReset: () => void }) {
  const a = analysis;
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Your resume report</h2>
          <p className="text-slate-500">{a.name ? `Prepared for ${a.name}` : "Based on the resume you provided"}</p>
        </div>
        <div className="flex gap-2 print:hidden">
          <button onClick={() => window.print()} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50">
            Save as PDF
          </button>
          <button onClick={onReset} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">
            Analyze another
          </button>
        </div>
      </div>

      {/* Overview */}
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <Card className="flex flex-col items-center justify-center text-center">
          <ScoreRing score={a.score} />
          <p className="mt-3 text-lg font-semibold">{a.grade}</p>
          <p className="text-sm text-slate-500">Overall resume score</p>
          <div className="mt-5 grid w-full grid-cols-3 gap-2 border-t border-slate-100 pt-5 text-center">
            <Stat value={a.skills.length} label="Skills" />
            <Stat value={a.experience.years ? `${a.experience.years}y` : "—"} label="Experience" />
            <Stat value={a.stats.words} label="Words" />
          </div>
          <p className="mt-4 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">{a.experience.level}</p>
        </Card>

        <Card>
          <h3 className="mb-4 font-semibold">Score breakdown</h3>
          <div className="space-y-4">
            {a.breakdown.map((p) => (
              <div key={p.label}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="font-medium text-slate-800">{p.label}</span>
                  <span className="tabular-nums text-slate-500">
                    {p.score} / {p.max}
                  </span>
                </div>
                <Bar value={p.score / p.max} />
                <p className="mt-1 text-xs text-slate-500">{p.note}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Checklists + suggestions */}
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="space-y-6">
          <Card>
            <h3 className="mb-3 font-semibold">Contact details</h3>
            <ul className="space-y-2 text-sm">
              <CheckItem ok={!!a.contact.email} label="Email" value={a.contact.email} />
              <CheckItem ok={!!a.contact.phone} label="Phone" value={a.contact.phone} />
              <CheckItem ok={!!a.contact.linkedin} label="LinkedIn" value={a.contact.linkedin} />
              <CheckItem ok={!!(a.contact.github || a.contact.website)} label="GitHub / Portfolio" value={a.contact.github ?? a.contact.website} />
            </ul>
          </Card>
          <Card>
            <h3 className="mb-3 font-semibold">Sections</h3>
            <ul className="space-y-2 text-sm">
              {a.sections.map((s) => (
                <CheckItem key={s.key} ok={s.found} label={s.label} />
              ))}
            </ul>
          </Card>
        </div>

        <Card>
          <h3 className="mb-1 font-semibold">How to improve</h3>
          <p className="mb-4 text-sm text-slate-500">Ordered by impact. Fix the high-priority items first.</p>
          {a.suggestions.length === 0 ? (
            <p className="text-sm text-emerald-700">Great work: we found nothing major to fix.</p>
          ) : (
            <ul className="space-y-2.5">
              {a.suggestions.map((s, i) => (
                <li key={i} className="flex gap-3 rounded-lg border border-slate-100 bg-slate-50/60 p-3 text-sm">
                  <span
                    className={`mt-0.5 h-fit shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                      s.priority === "high" ? "bg-red-100 text-red-700" : s.priority === "medium" ? "bg-amber-100 text-amber-800" : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {s.priority}
                  </span>
                  <span className="text-slate-700">{s.text}</span>
                </li>
              ))}
            </ul>
          )}
          {a.stats.actionVerbs.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">Action verbs you used</p>
              <div className="flex flex-wrap gap-1.5">
                {a.stats.actionVerbs.map((v) => (
                  <span key={v} className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs text-emerald-700">
                    {v}
                  </span>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Skills */}
      <Card>
        <h3 className="mb-1 font-semibold">Detected skills</h3>
        <p className="mb-4 text-sm text-slate-500">Grouped by category. Bigger counts mean the skill is mentioned more often.</p>
        {a.skills.length === 0 ? (
          <p className="text-sm text-slate-500">No recognisable skills found. Add a Skills section listing your tools and technologies.</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((cat) => {
              const list = a.skills.filter((s) => s.skill.category === cat);
              if (!list.length) return null;
              return (
                <div key={cat}>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">{cat}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {list.map(({ skill, count }) => (
                      <span key={skill.name} className="inline-flex items-center gap-1 rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-800">
                        {skill.name}
                        {count > 1 && <span className="text-indigo-400">×{count}</span>}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {/* Careers */}
      <section>
        <h3 className="text-xl font-bold tracking-tight text-slate-900">Recommended career paths</h3>
        <p className="mb-4 text-slate-500">Ranked by how well your current skills match what each role needs.</p>
        {a.careers.length === 0 ? (
          <Card>
            <p className="text-sm text-slate-500">We couldn&apos;t match any careers yet. Add more skills to your resume and try again.</p>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {a.careers.map((c, i) => (
              <CareerCard key={c.career.id} match={c} rank={i + 1} />
            ))}
          </div>
        )}
      </section>

      <JobMatcher resumeText={resumeText} />
    </>
  );
}

function CareerCard({ match, rank }: { match: CareerMatch; rank: number }) {
  const { career, score, matched, missingCore, missingBonus } = match;
  const toLearn = [...missingCore, ...missingBonus].slice(0, 5);
  return (
    <Card className="flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-400">
            #{rank} · {career.field}
          </p>
          <h4 className="mt-0.5 font-semibold text-slate-900">{career.title}</h4>
        </div>
        <span className={`shrink-0 rounded-lg px-2 py-1 text-sm font-bold tabular-nums ${score >= 70 ? "bg-emerald-50 text-emerald-700" : score >= 45 ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-600"}`}>
          {score}%
        </span>
      </div>
      <div className="mt-3">
        <Bar value={score / 100} />
      </div>
      <p className="mt-3 text-sm text-slate-600">{career.description}</p>

      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-slate-500">You have</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {matched.map((s) => (
          <span key={s} className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs text-emerald-800">
            {s}
          </span>
        ))}
      </div>

      {toLearn.length > 0 && (
        <>
          <p className="mt-3 text-xs font-medium uppercase tracking-wide text-slate-500">Learn next</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {toLearn.map((s) => (
              <span key={s} className={`rounded-full px-2 py-0.5 text-xs ${missingCore.includes(s) ? "bg-amber-50 text-amber-800 ring-1 ring-amber-200" : "bg-slate-100 text-slate-600"}`}>
                {s}
              </span>
            ))}
          </div>
        </>
      )}

      <div className="mt-auto pt-4">
        {career.roadmap ? (
          <a href={career.roadmap} target="_blank" rel="noreferrer" className="text-sm font-medium text-indigo-600 hover:underline print:hidden">
            View learning roadmap →
          </a>
        ) : (
          <a
            href={`https://www.coursera.org/search?query=${encodeURIComponent(career.title)}`}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-indigo-600 hover:underline print:hidden"
          >
            Find courses →
          </a>
        )}
      </div>
    </Card>
  );
}

function JobMatcher({ resumeText }: { resumeText: string }) {
  const [jd, setJd] = useState("");
  const [result, setResult] = useState<JobMatch | null>(null);

  return (
    <Card className="print:hidden">
      <h3 className="font-semibold">Match against a job description</h3>
      <p className="mb-4 text-sm text-slate-500">Paste a job posting to see how well your resume fits it and which keywords you are missing.</p>
      <textarea
        value={jd}
        onChange={(e) => setJd(e.target.value)}
        placeholder="Paste the job description here…"
        className="h-40 w-full resize-y rounded-xl border border-slate-300 p-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      />
      <button
        disabled={jd.trim().length < 40}
        onClick={() => setResult(matchJob(resumeText, jd))}
        className="mt-3 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Check match
      </button>

      {result && (
        <div className="mt-6 grid gap-6 border-t border-slate-100 pt-6 md:grid-cols-[180px_1fr]">
          <div className="text-center">
            <ScoreRing score={result.score} size={130} />
            <p className="mt-2 text-sm text-slate-500">Job match</p>
          </div>
          <div className="space-y-4 text-sm">
            <ChipGroup title="Matching skills" items={result.matchedSkills} tone="good" empty="No required skills matched yet." />
            <ChipGroup title="Missing skills: add these if you have them" items={result.missingSkills} tone="bad" empty="You cover every skill we detected in this posting." />
            <ChipGroup title="Missing keywords from the posting" items={result.missingKeywords} tone="neutral" empty="Your resume already uses the posting's main keywords." />
          </div>
        </div>
      )}
    </Card>
  );
}

// ---------------- UI primitives ----------------

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm break-inside-avoid sm:p-6 ${className}`}>{children}</div>;
}

function Bar({ value }: { value: number }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  const color = pct >= 70 ? "bg-emerald-500" : pct >= 45 ? "bg-amber-500" : "bg-red-500";
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
      <div className={`h-full rounded-full ${color} transition-all duration-700`} style={{ width: `${pct}%` }} />
    </div>
  );
}

function ScoreRing({ score, size = 150 }: { score: number; size?: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const color = score >= 70 ? "#10b981" : score >= 45 ? "#f59e0b" : "#ef4444";
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className="mx-auto">
      <circle cx="60" cy="60" r={r} fill="none" stroke="#f1f5f9" strokeWidth="10" />
      <circle
        cx="60"
        cy="60"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - score / 100)}
        transform="rotate(-90 60 60)"
        style={{ transition: "stroke-dashoffset 0.8s ease" }}
      />
      <text x="60" y="58" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900" style={{ fontSize: 30, fontWeight: 700 }}>
        {score}
      </text>
      <text x="60" y="82" textAnchor="middle" className="fill-slate-400" style={{ fontSize: 11 }}>
        / 100
      </text>
    </svg>
  );
}

function Stat({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div>
      <p className="text-lg font-semibold tabular-nums text-slate-900">{value}</p>
      <p className="text-xs text-slate-500">{label}</p>
    </div>
  );
}

function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-4 w-4 shrink-0 ${className}`} fill="currentColor">
      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0z" clipRule="evenodd" />
    </svg>
  );
}

function CheckItem({ ok, label, value }: { ok: boolean; label: string; value?: string | null }) {
  return (
    <li className="flex items-start gap-2.5">
      {ok ? (
        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700">
          <Check className="h-3 w-3" />
        </span>
      ) : (
        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-red-100 text-xs font-bold text-red-600">✕</span>
      )}
      <span className="min-w-0">
        <span className={ok ? "text-slate-800" : "text-slate-500"}>{label}</span>
        {value && <span className="block truncate text-xs text-slate-400">{value}</span>}
      </span>
    </li>
  );
}

function ChipGroup({ title, items, tone, empty }: { title: string; items: string[]; tone: "good" | "bad" | "neutral"; empty: string }) {
  const cls = tone === "good" ? "bg-emerald-50 text-emerald-800" : tone === "bad" ? "bg-red-50 text-red-700" : "bg-slate-100 text-slate-700";
  return (
    <div>
      <p className="mb-1.5 text-xs font-medium uppercase tracking-wide text-slate-500">{title}</p>
      {items.length ? (
        <div className="flex flex-wrap gap-1.5">
          {items.map((s) => (
            <span key={s} className={`rounded-full px-2.5 py-0.5 text-xs ${cls}`}>
              {s}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-slate-500">{empty}</p>
      )}
    </div>
  );
}
