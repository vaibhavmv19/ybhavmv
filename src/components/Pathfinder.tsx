"use client";
import { useEffect, useRef, useState } from "react";
import { Eraser, Play, RotateCcw } from "lucide-react";

const R = 11, C = 20;
type Mode = "start" | "end" | "wall";

// Dijkstra on a 4-connected grid with unit edge weights. Returns visit order and shortest path.
function dijkstra(walls: boolean[], s: number, e: number) {
  const n = R * C;
  const dist = Array<number>(n).fill(Infinity), prev = Array<number>(n).fill(-1), done = Array<boolean>(n).fill(false);
  const order: number[] = [];
  dist[s] = 0;
  for (;;) {
    let u = -1;
    for (let i = 0; i < n; i++) if (!done[i] && dist[i] < Infinity && (u < 0 || dist[i] < dist[u])) u = i;
    if (u < 0) break;
    done[u] = true;
    order.push(u);
    if (u === e) break;
    const r = Math.floor(u / C), c = u % C;
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
      const v = nr * C + nc;
      if (walls[v] || done[v]) continue;
      if (dist[u] + 1 < dist[v]) { dist[v] = dist[u] + 1; prev[v] = u; }
    }
  }
  const path: number[] = [];
  if (done[e]) for (let x = e; x !== -1; x = prev[x]) path.unshift(x);
  return { order, path };
}

export default function Pathfinder() {
  const [start, setStart] = useState(5 * C + 3);
  const [end, setEnd] = useState(5 * C + 16);
  const [walls, setWalls] = useState<boolean[]>(() => Array<boolean>(R * C).fill(false));
  const [mode, setMode] = useState<Mode>("wall");
  const [res, setRes] = useState<{ order: number[]; path: number[] } | null>(null);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const paint = useRef(true);

  const total = res ? res.order.length + res.path.length : 0;
  const visited = res ? new Set(res.order.slice(0, step)) : new Set<number>();
  const pathSet = res ? new Set(res.path.slice(0, Math.max(0, step - res.order.length))) : new Set<number>();
  const finished = !!res && !running && step >= total;

  useEffect(() => {
    if (!running) return;
    if (step >= total) { setRunning(false); return; }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setStep(reduce ? total : step + 1), reduce ? 0 : 16);
    return () => clearTimeout(t);
  }, [running, step, total]);

  const clearRun = () => { setRes(null); setStep(0); setRunning(false); };

  const place = (i: number, drag = false) => {
    if (running) return;
    if (mode === "wall") {
      if (i === start || i === end) return;
      if (!drag) paint.current = !walls[i];
      if (walls[i] === paint.current) return;
      clearRun();
      setWalls((w) => w.map((x, j) => (j === i ? paint.current : x)));
    } else if (!drag && i !== start && i !== end) {
      clearRun();
      setWalls((w) => w.map((x, j) => (j === i ? false : x)));
      if (mode === "start") setStart(i);
      else setEnd(i);
    }
  };

  const run = () => { clearRun(); setRes(dijkstra(walls, start, end)); setRunning(true); };

  const btn = "inline-flex items-center gap-2 rounded border px-3 py-2 text-sm transition-colors disabled:opacity-40";
  const label = (i: number) => `Row ${Math.floor(i / C) + 1}, column ${(i % C) + 1}: ${i === start ? "start" : i === end ? "end" : walls[i] ? "wall" : "open"}`;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Lab controls">
        {(["start", "end", "wall"] as Mode[]).map((m) => (
          <button key={m} aria-pressed={mode === m} onClick={() => setMode(m)} className={`${btn} ${mode === m ? "border-accent text-white" : "border-line text-neutral-400 hover:text-white"}`}>
            {m === "wall" ? "Draw walls" : `Set ${m}`}
          </button>
        ))}
        <span className="mx-1 hidden h-5 w-px bg-line sm:block" />
        <button onClick={run} disabled={running} className={`${btn} border-accent bg-accent text-white hover:bg-accent/80`}><Play size={15} />Run</button>
        <button onClick={clearRun} className={`${btn} border-line text-neutral-300 hover:text-white`}><RotateCcw size={15} />Reset</button>
        <button onClick={() => { clearRun(); setWalls(Array<boolean>(R * C).fill(false)); }} disabled={running} className={`${btn} border-line text-neutral-300 hover:text-white`}><Eraser size={15} />Clear walls</button>
      </div>

      <div className="mt-5 overflow-x-auto">
        <div className="grid min-w-[320px] gap-px border border-line bg-line sm:min-w-[520px]" style={{ gridTemplateColumns: `repeat(${C}, minmax(0, 1fr))` }}>
          {Array.from({ length: R * C }, (_, i) => {
            const cls = i === start ? "bg-accent" : i === end ? "bg-white" : walls[i] ? "bg-neutral-600" : pathSet.has(i) ? "bg-neutral-200" : visited.has(i) ? "bg-accent/30" : "bg-panel";
            return (
              <button
                key={i}
                aria-label={label(i)}
                onPointerDown={() => place(i)}
                onPointerEnter={(e) => e.buttons === 1 && place(i, true)}
                onClick={(e) => e.detail === 0 && place(i)}
                className={`aspect-square transition-colors duration-150 ${cls}`}
              />
            );
          })}
        </div>
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-neutral-500">
        {[["bg-accent", "Start"], ["bg-white", "End"], ["bg-neutral-600", "Wall"], ["bg-accent/30", "Visited"], ["bg-neutral-200", "Shortest path"]].map(([c, l]) => (
          <li key={l} className="flex items-center gap-2"><span className={`h-3 w-3 ${c}`} aria-hidden />{l}</li>
        ))}
      </ul>

      <p className="mt-3 text-sm text-neutral-400" role="status" aria-live="polite">
        {finished && res
          ? res.path.length ? `Shortest path: ${res.path.length - 1} steps. Visited ${res.order.length} cells.` : `No path found. Visited ${res.order.length} cells.`
          : running ? "Searching…" : "Pick a mode, click the grid, then press Run."}
      </p>
    </div>
  );
}
