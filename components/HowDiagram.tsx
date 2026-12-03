"use client";
import { useEffect, useRef, useState } from "react";
import { EDGES, POS_NARROW, POS_WIDE, howDiagram, type NodeId } from "@/lib/howDiagram";

const ORDER: NodeId[] = ["owner", "portal", "store", "tg", "stripe", "team", "menu", "guest", "wa"];

export default function HowDiagram({ lang }: { lang: string }) {
  const doc = howDiagram[lang] ?? howDiagram.en;
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [sel, setSel] = useState<NodeId | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    setSize({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);

  const narrow = size.w > 0 && size.w < 640;
  const pos = narrow ? POS_NARROW : POS_WIDE;
  const cols = narrow ? 3 : 4;
  const rows = narrow ? 4 : 3;
  const cw = size.w / cols;
  const ch = size.h / rows;
  const bw = Math.min(narrow ? cw - 12 : 190, cw - 12);
  const bh = narrow ? 74 : 84;
  const center = (id: NodeId) => ({ x: pos[id][0] * cw + cw / 2, y: pos[id][1] * ch + ch / 2 });

  // точка на краю прямокутника у напрямку до іншого вузла
  const edgePoint = (from: NodeId, to: NodeId) => {
    const a = center(from), b = center(to);
    const dx = b.x - a.x, dy = b.y - a.y;
    const sx = dx === 0 ? Infinity : bw / 2 / Math.abs(dx);
    const sy = dy === 0 ? Infinity : bh / 2 / Math.abs(dy);
    const k = Math.min(sx, sy);
    return { x: a.x + dx * k, y: a.y + dy * k };
  };

  const active = (e: { from: NodeId; to: NodeId }) => sel === null || e.from === sel || e.to === sel;

  return (
    <section className="mt-12" aria-label={doc.heading}>
      <style>{`
        @keyframes hwDash { to { stroke-dashoffset: -24; } }
        .hw-line { animation: hwDash 1.2s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .hw-line { animation: none; } .hw-dot { display: none; } }
      `}</style>
      <h2 className="text-xl font-medium">{doc.heading}</h2>
      <p className="mt-2 text-sm text-white/50">{doc.hint}</p>
      <div
        ref={box}
        className="relative mt-5 w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b0d]"
        style={{
          height: narrow ? 640 : 460,
          backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
        {size.w > 0 && (
          <>
            <svg className="absolute inset-0" width={size.w} height={size.h} viewBox={`0 0 ${size.w} ${size.h}`}>
              <defs>
                <filter id="hwGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" result="b" />
                  <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>
              {EDGES.map((e) => {
                const p1 = edgePoint(e.from, e.to), p2 = edgePoint(e.to, e.from);
                const color = e.direct ? "#6ee7b7" : "#d7c6a5";
                const id = `hw-${e.from}-${e.to}`;
                const on = active(e);
                const label = doc.edges[`${e.from}>${e.to}`];
                const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
                return (
                  <g key={id} opacity={on ? 1 : 0.15} style={{ transition: "opacity .25s" }}>
                    <path id={id} d={`M${p1.x},${p1.y} L${p2.x},${p2.y}`} stroke={color} strokeOpacity={0.55} strokeWidth={1.6}
                      strokeDasharray="6 6" fill="none" className="hw-line" filter="url(#hwGlow)" />
                    <circle className="hw-dot" r={3.5} fill={color} filter="url(#hwGlow)">
                      <animateMotion dur={`${2.4 + (e.n % 3) * 0.4}s`} repeatCount="indefinite" begin={`${(e.n % 4) * 0.3}s`}>
                        <mpath href={`#${id}`} />
                      </animateMotion>
                    </circle>
                    {on && (
                      <text x={mx} y={my - 6} textAnchor="middle" fontSize={narrow ? 10 : 11} fill={color} fillOpacity={0.9}
                        stroke="#0b0b0d" strokeWidth={3} paintOrder="stroke">{label}</text>
                    )}
                  </g>
                );
              })}
            </svg>
            {ORDER.map((id) => {
              const c = center(id);
              const n = doc.nodes[id];
              const isSel = sel === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSel(isSel ? null : id)}
                  aria-pressed={isSel}
                  className={`absolute rounded-2xl border px-3 py-2 text-left backdrop-blur transition ${
                    isSel ? "border-[#d7c6a5] bg-[#1b1812] shadow-[0_0_24px_rgba(215,198,165,0.35)]" : "border-white/15 bg-[#121214] hover:border-[#d7c6a5]/60"
                  }`}
                  style={{ left: c.x - bw / 2, top: c.y - bh / 2, width: bw, height: bh }}
                >
                  <span className={`block font-medium leading-tight text-white ${narrow ? "text-[11px]" : "text-[13px]"}`}>{n.t}</span>
                  <span className={`mt-1 block leading-tight text-white/45 ${narrow ? "text-[9px]" : "text-[11px]"}`}>{n.s}</span>
                </button>
              );
            })}
          </>
        )}
      </div>
      <div className="mt-4 min-h-[96px] rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        {sel ? (
          <>
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-base font-medium text-[#d7c6a5]">{doc.nodes[sel].t}</h3>
              <button type="button" onClick={() => setSel(null)} className="text-xs tracking-[0.15em] text-white/40 hover:text-white">{doc.close}</button>
            </div>
            <p className="mt-1 text-xs text-white/40">{doc.nodes[sel].s}</p>
            <p className="mt-3 text-[15px] leading-7 text-white/70">{doc.nodes[sel].d}</p>
          </>
        ) : (
          <p className="text-sm leading-7 text-white/40">{doc.note}</p>
        )}
      </div>
      {sel && <p className="mt-3 text-xs text-white/30">{doc.note}</p>}
    </section>
  );
}
