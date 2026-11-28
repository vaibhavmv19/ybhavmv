"use client";
import { useEffect, useRef } from "react";

const CELL = 34, SPEED = 20, DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

// Decorative hero background: a looping shortest-path search (BFS, i.e. Dijkstra with unit weights) across a random maze.
export default function HeroGrid() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cols = 0, rows = 0, raf = 0, t0 = 0, maxD = 0;
    let wall: boolean[] = [], dist: number[] = [], path: number[] = [];

    const plan = () => {
      const n = cols * rows;
      wall = Array.from({ length: n }, () => Math.random() < 0.2);
      const s = Math.floor(Math.random() * n);
      wall[s] = false;
      dist = Array<number>(n).fill(-1);
      const prev = Array<number>(n).fill(-1);
      const q = [s];
      dist[s] = 0;
      for (let k = 0; k < q.length; k++) {
        const u = q[k], r = Math.floor(u / cols), c = u % cols;
        for (const [dr, dc] of DIRS) {
          const nr = r + dr, nc = c + dc;
          if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
          const v = nr * cols + nc;
          if (wall[v] || dist[v] >= 0) continue;
          dist[v] = dist[u] + 1; prev[v] = u; q.push(v);
        }
      }
      const e = q[Math.max(0, Math.floor(q.length * (0.6 + 0.4 * Math.random())) - 1)];
      path = [];
      for (let x = e; x !== -1; x = prev[x]) path.unshift(x);
      maxD = dist[q[q.length - 1]];
      t0 = performance.now();
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, cv.clientWidth, cv.clientHeight);
      const front = reduce ? -1 : t * SPEED, done = maxD / SPEED;
      const pp = Math.min(1, Math.max(0, (t - done) / 1.2));
      const life = 1 - Math.min(1, Math.max(0, (t - done - 2.7) / 1));
      for (let i = 0; i < wall.length; i++) {
        const x = (i % cols) * CELL, y = Math.floor(i / cols) * CELL;
        if (wall[i]) { ctx.fillStyle = "rgba(255,255,255,0.09)"; ctx.fillRect(x + 6, y + 6, CELL - 12, CELL - 12); continue; }
        ctx.fillStyle = "rgba(255,255,255,0.08)";
        ctx.fillRect(x + CELL / 2 - 1, y + CELL / 2 - 1, 2, 2);
        const age = front - dist[i];
        if (dist[i] >= 0 && age >= 0) {
          ctx.fillStyle = `rgba(179,38,46,${Math.max(0, 1 - age / 14) * 0.55 * life})`;
          ctx.fillRect(x + 4, y + 4, CELL - 8, CELL - 8);
        }
      }
      ctx.fillStyle = `rgba(245,245,245,${0.9 * life})`;
      for (const i of path.slice(0, Math.ceil(pp * path.length))) {
        ctx.fillRect((i % cols) * CELL + CELL / 2 - 4, Math.floor(i / cols) * CELL + CELL / 2 - 4, 8, 8);
      }
    };

    const loop = () => {
      if ((performance.now() - t0) / 1000 > maxD / SPEED + 3.9) plan();
      draw((performance.now() - t0) / 1000);
      raf = requestAnimationFrame(loop);
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = cv.clientWidth, h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / CELL); rows = Math.ceil(h / CELL);
      plan();
      if (reduce) draw(0);
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reduce) raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} aria-hidden className="block h-full w-full" />;
}
