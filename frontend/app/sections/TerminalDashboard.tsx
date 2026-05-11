"use client";

import { useState, useEffect, useMemo } from "react";
import { TERMINAL_DATA } from "@/lib/terminal-data";
import type { Palette, Density, TerminalTweaks } from "@/lib/terminal-types";

const PALETTES: Record<string, Palette> = {
  onyx: { bg: "#0a0a0c", surface: "#101015", surface2: "#15151d", border: "#1f1f2a", text: "#e9eaf2", dim: "#8b8da3", muted: "#5b5d72", accent: "#FFB200", up: "#21d07a", down: "#ff4d5e", flat: "#5b5d72", cyan: "#5cd1ff", mag: "#ff66c8", name: "Onyx · Amber" },
  carbon: { bg: "#000000", surface: "#070707", surface2: "#0e0e0e", border: "#1c1c1c", text: "#dffd9c", dim: "#7a946a", muted: "#506447", accent: "#dffd9c", up: "#dffd9c", down: "#ff5562", flat: "#506447", cyan: "#7cf0c8", mag: "#f5a5ff", name: "Carbon · Phosphor" },
  midnight: { bg: "#06111f", surface: "#0b1a2c", surface2: "#102236", border: "#1b3656", text: "#e6edf6", dim: "#85a0c3", muted: "#5a738f", accent: "#46c8ff", up: "#41e0a6", down: "#ff6e7a", flat: "#6f86a4", cyan: "#46c8ff", mag: "#c89bff", name: "Midnight · Cyan" },
  paper: { bg: "#f3efe6", surface: "#fbf8f1", surface2: "#f6f1e3", border: "#dad2bd", text: "#1a1a1a", dim: "#5b5b5b", muted: "#888477", accent: "#b8410e", up: "#177545", down: "#b8410e", flat: "#6b6b6b", cyan: "#1d4ed8", mag: "#a21caf", name: "Paper · Folha" },
};

const FONT_MONO: Record<string, string> = {
  ibm: "'IBM Plex Mono', ui-monospace, monospace",
  jet: "'JetBrains Mono', ui-monospace, monospace",
  geist: "'Geist Mono', ui-monospace, monospace",
  berk: "'Berkeley Mono', 'IBM Plex Mono', ui-monospace, monospace",
};

const FONT_TEXT: Record<string, string> = {
  inter: "'Inter', ui-sans-serif, system-ui",
  geist: "'Geist', 'Inter', ui-sans-serif, system-ui",
  serif: "'Source Serif 4', 'Spectral', ui-serif, Georgia",
  plexserif: "'IBM Plex Serif', ui-serif, Georgia",
};

const DENSITIES: Record<string, Density> = {
  tight: { pad: 6, rowH: 18, fontSize: 11.5, gap: 6, lineH: 1.35 },
  regular: { pad: 9, rowH: 22, fontSize: 12.5, gap: 9, lineH: 1.45 },
  comfy: { pad: 13, rowH: 28, fontSize: 13.5, gap: 13, lineH: 1.55 },
};

const DEFAULT_TWEAKS: TerminalTweaks = {
  palette: "paper",
  mono: "ibm",
  sans: "inter",
  density: "regular",
  layout: "wide",
  hero: "ticker",
  showFunctionBar: true,
  blink: true,
};

// Helpers
const fmt = (n: number) => n.toLocaleString("pt-BR");
const signed = (n: number, dec = 1) => (n > 0 ? "+" : "") + n.toFixed(dec);
const pad2 = (n: number) => String(n).padStart(2, "0");

function fmtTime(d: Date) {
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
}

// Atoms
function Dot({ color, pulse }: { color: string; pulse?: boolean }) {
  return (
    <span
      style={{
        display: "inline-block",
        width: 7,
        height: 7,
        borderRadius: 99,
        background: color,
        boxShadow: `0 0 6px ${color}`,
        animation: pulse ? "tk-pulse 1.2s ease-in-out infinite" : undefined,
        verticalAlign: "middle",
      }}
    />
  );
}

function Spark({ data, color, height = 18, width = 64, fill = false }: { data: number[]; color: string; height?: number; width?: number; fill?: boolean }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * (height - 2) - 1;
    return [x, y] as [number, number];
  });
  const path = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const area = `${path} L${width},${height} L0,${height} Z`;
  return (
    <svg width={width} height={height} style={{ display: "block" }}>
      {fill && <path d={area} fill={color} opacity={0.18} />}
      <path d={path} fill="none" stroke={color} strokeWidth="1.25" />
    </svg>
  );
}

// Chrome components
function FunctionBar({ p, time }: { p: Palette; time: string }) {
  const fns = [
    ["F1", "HOME"],
    ["F2", "RADAR"],
    ["F3", "CAND"],
    ["F4", "BRAS"],
    ["F5", "MÍDIA"],
    ["F6", "REDES"],
    ["F7", "PESQ"],
    ["F8", "AGENDA"],
    ["F9", "MAPA"],
    ["F10", "ALERT"],
    ["F11", "HELP"],
    ["F12", "CFG"],
  ];
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto 1fr auto",
        alignItems: "center",
        gap: 12,
        padding: "4px 10px",
        background: p.surface2,
        borderBottom: `1px solid ${p.border}`,
        fontFamily: "var(--mono)",
        fontSize: 11,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ color: p.accent, fontWeight: 700, letterSpacing: ".16em" }}>
          PRES<span style={{ color: p.text }}>·BR26</span>
        </span>
        <span style={{ color: p.muted }}>|</span>
        <span style={{ color: p.dim }}>POLITICAL · TERMINAL</span>
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 2, flexWrap: "wrap" }}>
        {fns.map(([k, n], i) => (
          <span
            key={k}
            style={{
              display: "inline-flex",
              alignItems: "baseline",
              gap: 4,
              padding: "2px 6px",
              color: i === 0 ? p.bg : p.dim,
              background: i === 0 ? p.accent : "transparent",
            }}
          >
            <span style={{ opacity: 0.6, fontSize: 9 }}>{k}</span>
            <span style={{ fontWeight: 600 }}>{n}</span>
          </span>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, color: p.dim }}>
        <span>
          <Dot color={p.up} pulse /> LIVE
        </span>
        <span style={{ color: p.text, fontVariantNumeric: "tabular-nums" }}>{time}</span>
        <span style={{ color: p.muted }}>BSB</span>
      </div>
    </div>
  );
}

function CommandBar({ p, query, setQuery }: { p: Palette; query: string; setQuery: (q: string) => void }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto 1fr auto auto auto",
        alignItems: "center",
        gap: 12,
        padding: "5px 10px",
        background: p.surface,
        borderBottom: `1px solid ${p.border}`,
        fontFamily: "var(--mono)",
        fontSize: 11.5,
      }}
    >
      <div style={{ color: p.accent, fontWeight: 700 }}>{">"}</div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="digite comando · LULA <GO> · PESQ DTFL · STF MARCO · HELP"
        style={{
          background: "transparent",
          border: "none",
          outline: "none",
          color: p.text,
          fontFamily: "var(--mono)",
          fontSize: 11.5,
          width: "100%",
        }}
      />
      <span style={{ color: p.muted }}>·</span>
      <span style={{ color: p.dim }}>
        SESSÃO <span style={{ color: p.text }}>OP-2841</span>
      </span>
      <span style={{ color: p.dim }}>BR26-MASTER</span>
    </div>
  );
}

function TickerStrip({ p, items, blink }: { p: Palette; items: typeof TERMINAL_DATA.tickerItems; blink: boolean }) {
  const all = [...items, ...items];
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        background: p.bg,
        borderBottom: `1px solid ${p.border}`,
        height: 24,
      }}
    >
      <style>{`@keyframes tk-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}@keyframes tk-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.9)}}@keyframes tk-blink{50%{opacity:0}}`}</style>
      <div style={{ display: "inline-flex", whiteSpace: "nowrap", animation: "tk-marquee 90s linear infinite", willChange: "transform" }}>
        {all.map((it, i) => {
          const tone = it.tone === "up" ? p.up : it.tone === "down" ? p.down : p.text;
          const arrow = it.tone === "up" ? "▲" : it.tone === "down" ? "▼" : "◆";
          return (
            <span
              key={i}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "4px 18px",
                fontFamily: "var(--mono)",
                fontSize: 11.5,
                color: p.dim,
                borderRight: `1px solid ${p.border}`,
              }}
            >
              <span style={{ color: tone, fontSize: 9 }}>{arrow}</span>
              <span style={{ color: p.accent, fontWeight: 700 }}>{it.tag}</span>
              <span style={{ color: p.text, opacity: 0.92 }}>{it.text}</span>
            </span>
          );
        })}
      </div>
      {blink && (
        <span
          style={{
            position: "absolute",
            right: 6,
            top: 7,
            color: p.accent,
            fontFamily: "var(--mono)",
            fontSize: 10,
            animation: "tk-blink 1s steps(2) infinite",
          }}
        >
          ● REC
        </span>
      )}
    </div>
  );
}

// Hero components
function HeroTickerStatus({ p }: { p: Palette }) {
  const { candidates } = TERMINAL_DATA;
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${candidates.length}, 1fr)`, borderBottom: `1px solid ${p.border}` }}>
      {candidates.map((c, i) => (
        <div
          key={c.id}
          style={{
            padding: "10px 14px",
            borderRight: i === candidates.length - 1 ? "none" : `1px solid ${p.border}`,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span style={{ display: "inline-block", width: 6, height: 6, background: c.color, borderRadius: 1 }} />
              <span style={{ fontFamily: "var(--mono)", fontWeight: 700, fontSize: 11, letterSpacing: ".04em" }}>{c.short.toUpperCase()}</span>
              <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: p.dim }}>{c.party}</span>
            </div>
            <Spark data={c.trend7d} color={c.color} width={56} height={16} fill />
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6, fontFamily: "var(--mono)" }}>
            <span style={{ fontSize: 24, fontWeight: 600, color: p.text, fontVariantNumeric: "tabular-nums", letterSpacing: "-.01em" }}>{c.poll.toFixed(1)}</span>
            <span style={{ fontSize: 11, color: p.dim }}>%1T</span>
            <span style={{ marginLeft: "auto", fontSize: 11, color: c.pollDelta >= 0 ? p.up : p.down, fontVariantNumeric: "tabular-nums" }}>
              {c.pollDelta >= 0 ? "▲" : "▼"} {signed(c.pollDelta, 1)}
            </span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 6,
              fontFamily: "var(--mono)",
              fontSize: 10.5,
              color: p.dim,
            }}
          >
            <div>
              <div style={{ color: p.muted, fontSize: 9, letterSpacing: ".08em" }}>MENÇ</div>
              <div style={{ color: p.text }}>{fmt(c.mentions)}</div>
            </div>
            <div>
              <div style={{ color: p.muted, fontSize: 9, letterSpacing: ".08em" }}>REJ</div>
              <div style={{ color: p.text }}>{c.rejection.toFixed(0)}%</div>
            </div>
            <div>
              <div style={{ color: p.muted, fontSize: 9, letterSpacing: ".08em" }}>SENT</div>
              <div style={{ color: c.sentiment > 0.05 ? p.up : c.sentiment < -0.05 ? p.down : p.flat }}>{signed(c.sentiment, 2)}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function StatusBar({ p, time }: { p: Palette; time: string }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto auto auto 1fr auto auto auto",
        alignItems: "center",
        gap: 14,
        padding: "4px 10px",
        background: p.surface2,
        borderTop: `1px solid ${p.border}`,
        fontFamily: "var(--mono)",
        fontSize: 10.5,
        color: p.dim,
      }}
    >
      <span>
        <Dot color={p.up} pulse /> FEED OK
      </span>
      <span>
        LAT <span style={{ color: p.text }}>184ms</span>
      </span>
      <span>
        QUEUE <span style={{ color: p.text }}>0</span>
      </span>
      <span style={{ color: p.muted, justifySelf: "center" }}>portal.política · br · 2026 · build 26.05.11-r3</span>
      <span>
        USR <span style={{ color: p.text }}>op-2841</span>
      </span>
      <span>
        PERFIL <span style={{ color: p.accent }}>CAMPANHA</span>
      </span>
      <span style={{ color: p.text, fontVariantNumeric: "tabular-nums" }}>{time}</span>
    </div>
  );
}

// Panel components
function PanelTitle({ code, label, right, p }: { code: string; label: string; right: string; p: Palette }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
        padding: "6px 10px",
        borderBottom: `1px solid ${p.border}`,
        fontFamily: "var(--mono)",
        fontSize: 10.5,
        letterSpacing: ".08em",
        textTransform: "uppercase",
      }}
    >
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <span style={{ color: p.accent, fontWeight: 700 }}>{code}</span>
        <span style={{ color: p.text, opacity: 0.85, letterSpacing: ".12em" }}>{label}</span>
      </div>
      <div style={{ color: p.dim, fontSize: 10 }}>{right}</div>
    </div>
  );
}

function Panel({ code, label, right, children, p, style }: { code: string; label: string; right: string; children: React.ReactNode; p: Palette; style?: React.CSSProperties }) {
  return (
    <div style={{ background: p.surface, border: `1px solid ${p.border}`, display: "flex", flexDirection: "column", minHeight: 0, ...style }}>
      <PanelTitle code={code} label={label} right={right} p={p} />
      <div style={{ flex: 1, minHeight: 0, overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function PanelFila({ p }: { p: Palette }) {
  const [filter, setFilter] = useState("all");
  const data = useMemo(() => {
    if (filter === "all") return TERMINAL_DATA.headlines;
    return TERMINAL_DATA.headlines.filter((h) => h.mentions.includes(filter));
  }, [filter]);

  return (
    <Panel p={p} code="FQ-01" label="Fila quente · urgência" right={`${data.length} itens`}>
      <div
        style={{
          display: "flex",
          gap: 4,
          padding: "6px 10px",
          borderBottom: `1px solid ${p.border}`,
          fontFamily: "var(--mono)",
          fontSize: 10.5,
        }}
      >
        {([{ k: "all", n: "TODOS" }, ...TERMINAL_DATA.candidates.map((c) => ({ k: c.id, n: c.short.toUpperCase(), c: c.color }))] as Array<{ k: string; n: string; c?: string }>).map((b) => (
          <button
            key={b.k}
            onClick={() => setFilter(b.k)}
            style={{
              cursor: "default",
              padding: "2px 8px",
              border: `1px solid ${filter === b.k ? p.accent : p.border}`,
              background: filter === b.k ? p.accent : "transparent",
              color: filter === b.k ? p.bg : b.c || p.text,
              fontFamily: "var(--mono)",
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: ".04em",
            }}
          >
            {b.n}
          </button>
        ))}
      </div>
      <div style={{ overflowY: "auto", maxHeight: "100%" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "var(--mono)", fontSize: 11.5 }}>
          <thead>
            <tr style={{ color: p.muted, textAlign: "left", fontSize: 10, letterSpacing: ".1em" }}>
              <th style={{ padding: "6px 10px", borderBottom: `1px solid ${p.border}`, width: 38 }}>#</th>
              <th style={{ padding: "6px 6px", borderBottom: `1px solid ${p.border}`, width: 48 }}>HORA</th>
              <th style={{ padding: "6px 6px", borderBottom: `1px solid ${p.border}`, width: 90 }}>FONTE</th>
              <th style={{ padding: "6px 6px", borderBottom: `1px solid ${p.border}` }}>MANCHETE</th>
              <th style={{ padding: "6px 6px", borderBottom: `1px solid ${p.border}`, width: 80 }}>TEMAS</th>
              <th style={{ padding: "6px 6px", borderBottom: `1px solid ${p.border}`, width: 40, textAlign: "right" }}>SEN</th>
              <th style={{ padding: "6px 10px", borderBottom: `1px solid ${p.border}`, width: 46, textAlign: "right" }}>URG</th>
            </tr>
          </thead>
          <tbody>
            {data.map((h, i) => {
              const ol = TERMINAL_DATA.outlets.find((o) => o.id === h.outlet);
              const senColor = h.sentiment > 0.05 ? p.up : h.sentiment < -0.05 ? p.down : p.flat;
              return (
                <tr key={h.id} style={{ borderBottom: `1px solid ${p.border}` }}>
                  <td style={{ padding: "7px 10px", color: p.dim, fontVariantNumeric: "tabular-nums" }}>{String(i + 1).padStart(2, "0")}</td>
                  <td style={{ padding: "7px 6px", color: p.dim }}>{h.time}</td>
                  <td style={{ padding: "7px 6px", color: p.text }}>{ol?.name || h.outlet}</td>
                  <td style={{ padding: "7px 6px", color: p.text, fontFamily: "var(--sans)", fontSize: 13, lineHeight: 1.35, maxWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 500 }}>{h.title}</div>
                        <div style={{ marginTop: 2, fontSize: 11.5, color: p.dim, fontFamily: "var(--sans)" }}>{h.summary}</div>
                        {h.mentions.length > 0 && (
                          <div style={{ marginTop: 4, display: "flex", gap: 4, flexWrap: "wrap" }}>
                            {h.mentions.map((m) => {
                              const c = TERMINAL_DATA.candidates.find((c) => c.id === m);
                              return c ? (
                                <span key={m} style={{ fontFamily: "var(--mono)", fontSize: 9.5, color: c.color, border: `1px solid ${c.color}`, padding: "0 4px", letterSpacing: ".04em" }}>
                                  {c.short.toUpperCase()}
                                </span>
                              ) : null;
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "7px 6px", color: p.dim, fontSize: 10.5 }}>
                    {h.themes.slice(0, 2).map((t, idx) => (
                      <div key={t}>{idx ? "+" : "·"} {t}</div>
                    ))}
                  </td>
                  <td style={{ padding: "7px 6px", textAlign: "right", color: senColor, fontVariantNumeric: "tabular-nums" }}>{signed(h.sentiment, 2)}</td>
                  <td style={{ padding: "7px 10px", textAlign: "right", color: p.accent, fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>{h.urgency.toFixed(1)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

function PanelHeat({ p }: { p: Palette }) {
  const { outlets, themes, grid } = TERMINAL_DATA.heatGrid;
  const cell = (v: number) => ({
    background: `color-mix(in srgb, ${p.accent} ${Math.round(v * 100)}%, ${p.surface2})`,
    color: v > 0.55 ? p.bg : p.text,
    opacity: v > 0.1 ? 1 : 0.8,
  });

  return (
    <Panel p={p} code="HT-02" label="Mapa de calor · fonte × tema" right="6h">
      <div style={{ overflow: "auto", maxHeight: "100%" }}>
        <table style={{ borderCollapse: "collapse", fontFamily: "var(--mono)", fontSize: 10.5, width: "100%" }}>
          <thead>
            <tr>
              <th style={{ padding: "6px 8px", textAlign: "left", color: p.muted, fontSize: 9.5, letterSpacing: ".1em", borderBottom: `1px solid ${p.border}`, position: "sticky", top: 0, background: p.surface }}>
                FONTE
              </th>
              {themes.map((t) => (
                <th key={t} style={{ padding: "6px 4px", textAlign: "center", color: p.muted, fontSize: 9.5, letterSpacing: ".08em", borderBottom: `1px solid ${p.border}`, position: "sticky", top: 0, background: p.surface, minWidth: 54 }}>
                  {t.toUpperCase().slice(0, 7)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {outlets.map((o) => {
              const ol = TERMINAL_DATA.outlets.find((x) => x.id === o);
              return (
                <tr key={o}>
                  <td style={{ padding: "4px 8px", color: p.text, whiteSpace: "nowrap", borderBottom: `1px solid ${p.border}` }}>{ol ? ol.name : o}</td>
                  {themes.map((t) => {
                    const v = grid[o][t];
                    const s = cell(v);
                    return (
                      <td key={t} style={{ padding: "4px 4px", textAlign: "center", fontVariantNumeric: "tabular-nums", borderBottom: `1px solid ${p.border}`, ...s, fontSize: 10, fontWeight: v > 0.5 ? 700 : 500 }}>
                        {v > 0.05 ? v.toFixed(2) : "·"}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

function PanelPoll({ p }: { p: Palette }) {
  return (
    <Panel p={p} code="PQ-07" label="Datafolha · 1º turno (estimulada)" right="04.mai → 10.mai">
      <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column", gap: 8 }}>
        {TERMINAL_DATA.candidates.map((c) => (
          <div key={c.id} style={{ display: "grid", gridTemplateColumns: "80px 36px 1fr 56px", alignItems: "center", gap: 8 }}>
            <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: p.text }}>{c.short}</div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 9.5, color: p.dim }}>{c.party}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ height: 14, background: p.surface2, flex: 1, position: "relative", border: `1px solid ${p.border}` }}>
                <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(c.poll / 40) * 100}%`, background: c.color }} />
                <span style={{ position: "absolute", left: 6, top: 0, bottom: 0, display: "flex", alignItems: "center", fontFamily: "var(--mono)", fontSize: 10, color: "#fff", mixBlendMode: "difference", fontWeight: 700 }}>
                  {c.poll.toFixed(1)}%
                </span>
              </div>
            </div>
            <div style={{ textAlign: "right", fontFamily: "var(--mono)", fontSize: 11, color: c.pollDelta >= 0 ? p.up : p.down, fontVariantNumeric: "tabular-nums" }}>
              {c.pollDelta >= 0 ? "▲" : "▼"} {signed(c.pollDelta, 1)}
            </div>
          </div>
        ))}
        <div style={{ marginTop: 6, paddingTop: 8, borderTop: `1px dashed ${p.border}`, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, fontFamily: "var(--mono)", fontSize: 10, color: p.dim }}>
          <div>
            <div style={{ color: p.muted, fontSize: 9, letterSpacing: ".08em" }}>N</div>
            <div style={{ color: p.text, fontSize: 13 }}>2.004</div>
          </div>
          <div>
            <div style={{ color: p.muted, fontSize: 9, letterSpacing: ".08em" }}>MARGEM</div>
            <div style={{ color: p.text, fontSize: 13 }}>±2 p.p.</div>
          </div>
          <div>
            <div style={{ color: p.muted, fontSize: 9, letterSpacing: ".08em" }}>BRANCO/N</div>
            <div style={{ color: p.text, fontSize: 13 }}>12%</div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

function PanelSpectrum({ p }: { p: Palette }) {
  const { hours, left, center, right } = TERMINAL_DATA.spectrum24h;
  const w = 320,
    h = 160;
  const xStep = w / (hours.length - 1);
  const buildPath = (arr: number[]) => arr.map((v, i) => `${i ? "L" : "M"}${(i * xStep).toFixed(1)},${(h - (v / 70) * h).toFixed(1)}`).join(" ");
  const lines = [
    { name: "ESQ", data: left, color: "#E11D2A" },
    { name: "CTR", data: center, color: p.flat },
    { name: "DIR", data: right, color: "#1B7F4B" },
  ];

  return (
    <Panel p={p} code="SP-03" label="Cobertura · espectro 24h" right="hora local">
      <div style={{ padding: "8px 12px 4px", display: "flex", gap: 14, fontFamily: "var(--mono)", fontSize: 10.5, color: p.dim }}>
        {lines.map((l) => (
          <span key={l.name} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
            <span style={{ display: "inline-block", width: 8, height: 2, background: l.color }} />
            <span style={{ color: p.text }}>{l.name}</span>
            <span style={{ fontVariantNumeric: "tabular-nums" }}>{l.data[l.data.length - 1].toFixed(1)}%</span>
          </span>
        ))}
      </div>
      <div style={{ padding: "4px 12px 8px" }}>
        <svg viewBox={`0 0 ${w} ${h + 16}`} preserveAspectRatio="none" width="100%" height={h + 16} style={{ display: "block" }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={0} x2={w} y1={(h / 4) * i} y2={(h / 4) * i} stroke={p.border} strokeDasharray={i === 0 ? "0" : "2 4"} />
          ))}
          {lines.map((l) => (
            <path key={l.name} d={buildPath(l.data)} fill="none" stroke={l.color} strokeWidth="1.5" />
          ))}
          {lines.map((l) => {
            const lx = w,
              ly = h - (l.data[l.data.length - 1] / 70) * h;
            return <circle key={l.name + "d"} cx={lx} cy={ly} r="2.5" fill={l.color} />;
          })}
          {hours
            .filter((_, i) => i % 4 === 0)
            .map((label, i) => (
              <text key={label + i} x={i * xStep * 4} y={h + 12} fontSize="9" fill={p.muted} fontFamily="var(--mono)">
                {label}
              </text>
            ))}
        </svg>
      </div>
    </Panel>
  );
}

function PanelAgenda({ p }: { p: Palette }) {
  return (
    <Panel p={p} code="AG-05" label="Agenda Brasília · hoje" right="11.mai.26">
      <div style={{ overflowY: "auto", maxHeight: "100%" }}>
        {TERMINAL_DATA.agendaToday.map((e, i) => {
          const status = e.status;
          const sColor = status === "live" ? p.up : status === "done" ? p.muted : p.accent;
          const sLabel = status === "live" ? "AO VIVO" : status === "done" ? "FEITO" : "PRÓX";
          const organColor = e.organ === "STF" || e.organ === "STJ" ? p.mag : e.organ === "Câmara" || e.organ === "Senado" ? p.cyan : e.organ === "Planalto" ? p.up : p.accent;
          return (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "auto auto 1fr auto",
                alignItems: "center",
                gap: 10,
                padding: "6px 10px",
                borderBottom: `1px solid ${p.border}`,
                opacity: status === "done" ? 0.55 : 1,
              }}
            >
              <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: p.text, fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>
                {e.time}
              </div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 9.5, color: organColor, border: `1px solid ${organColor}`, padding: "1px 5px", letterSpacing: ".06em" }}>
                {e.organ.toUpperCase()}
              </div>
              <div style={{ fontFamily: "var(--sans)", fontSize: 12.5, color: p.text }}>{e.title}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: "var(--mono)", fontSize: 9.5, color: sColor, letterSpacing: ".08em" }}>
                {status === "live" && <Dot color={sColor} pulse />}
                {sLabel}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

function PanelTreemap({ p }: { p: Palette }) {
  const items = [...TERMINAL_DATA.topicTreemap].sort((a, b) => b.value - a.value);
  const total = items.reduce((s, i) => s + i.value, 0);
  const target = total / 3;
  const rows: { items: typeof items; val: number }[] = [];
  let row: typeof items = [],
    rowVal = 0;
  items.forEach((it) => {
    row.push(it);
    rowVal += it.value;
    if (rowVal >= target && rows.length < 2) {
      rows.push({ items: row, val: rowVal });
      row = [];
      rowVal = 0;
    }
  });
  if (row.length) rows.push({ items: row, val: rowVal });

  return (
    <Panel p={p} code="TM-06" label="Temas · peso do fluxo" right="6h">
      <div style={{ padding: 8, height: "100%", display: "flex", flexDirection: "column" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
          {rows.map((r, i) => (
            <div key={i} style={{ display: "flex", flex: r.val, gap: 2, minHeight: 0 }}>
              {r.items.map((it) => (
                <div
                  key={it.name}
                  style={{
                    flex: it.value,
                    background: it.color,
                    color: "#fff",
                    padding: "6px 8px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    fontFamily: "var(--mono)",
                    minWidth: 0,
                    overflow: "hidden",
                  }}
                >
                  <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", textShadow: "0 1px 0 rgba(0,0,0,.2)" }}>{it.name}</div>
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 4 }}>
                    <span style={{ fontSize: 18, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{it.value}</span>
                    <span style={{ fontSize: 10, opacity: 0.85 }}>{((it.value / total) * 100).toFixed(0)}%</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

function PanelAlerts({ p, blink }: { p: Palette; blink: boolean }) {
  const alerts = [
    { t: "14:36", sev: "CRIT", txt: "Variação >1.5σ em rejeição F.BOLSONARO (Datafolha)" },
    { t: "14:32", sev: "HIGH", txt: "Pico de menções ZEMA (+38% vs média horária)" },
    { t: "14:28", sev: "HIGH", txt: "STF · placar parcial inverte na votação do marco" },
    { t: "14:11", sev: "MED", txt: "Convergência narrativa direita: 4 outlets · tema \"vice\"" },
  ];
  const sevColor = (s: string) => (s === "CRIT" ? p.down : s === "HIGH" ? p.accent : p.cyan);

  return (
    <Panel p={p} code="AL-08" label="Alertas operacionais" right={`${alerts.length} abertos`}>
      <div>
        {alerts.map((a, i) => (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: "auto auto 1fr",
              gap: 10,
              padding: "7px 10px",
              borderBottom: `1px solid ${p.border}`,
              alignItems: "center",
              fontFamily: "var(--mono)",
            }}
          >
            <div style={{ fontSize: 11, color: p.dim, fontVariantNumeric: "tabular-nums" }}>{a.t}</div>
            <div
              style={{
                fontSize: 9.5,
                color: sevColor(a.sev),
                border: `1px solid ${sevColor(a.sev)}`,
                padding: "1px 5px",
                letterSpacing: ".08em",
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              {a.sev === "CRIT" && blink && <Dot color={p.down} pulse />}
              {a.sev}
            </div>
            <div style={{ fontFamily: "var(--sans)", fontSize: 12, color: p.text }}>{a.txt}</div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function PanelSourcePulse({ p }: { p: Palette }) {
  const maxC = Math.max(...TERMINAL_DATA.sourcePulse.map((s) => s.count));
  return (
    <Panel p={p} code="SR-04" label="Pulso de fontes" right={`${TERMINAL_DATA.sourcePulse.length} ativas`}>
      <div style={{ overflowY: "auto", maxHeight: "100%" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "var(--mono)", fontSize: 11 }}>
          <thead>
            <tr style={{ color: p.muted, textAlign: "left", fontSize: 9.5, letterSpacing: ".1em" }}>
              <th style={{ padding: "6px 10px", borderBottom: `1px solid ${p.border}` }}>FONTE</th>
              <th style={{ padding: "6px 4px", borderBottom: `1px solid ${p.border}`, width: 36 }}>TP</th>
              <th style={{ padding: "6px 4px", borderBottom: `1px solid ${p.border}`, width: 80, textAlign: "right" }}>VOL</th>
              <th style={{ padding: "6px 4px", borderBottom: `1px solid ${p.border}`, width: 90 }}>%FLUXO</th>
              <th style={{ padding: "6px 4px", borderBottom: `1px solid ${p.border}`, width: 48, textAlign: "right" }}>ÚLT</th>
            </tr>
          </thead>
          <tbody>
            {TERMINAL_DATA.sourcePulse.map((s) => {
              const ol = TERMINAL_DATA.outlets.find((o) => o.id === s.outlet);
              const c = ol?.kind === "institutional" ? p.cyan : ol?.spectrum === "left" ? "#E11D2A" : ol?.spectrum === "right" ? "#1B7F4B" : p.text;
              return (
                <tr key={s.outlet} style={{ borderBottom: `1px solid ${p.border}` }}>
                  <td style={{ padding: "5px 10px", color: p.text }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ display: "inline-block", width: 5, height: 5, background: c, borderRadius: 1 }} />
                      {ol?.name || s.outlet}
                    </div>
                  </td>
                  <td style={{ padding: "5px 4px", color: p.dim, fontSize: 9.5, letterSpacing: ".08em" }}>{ol?.kind === "institutional" ? "OFC" : "MID"}</td>
                  <td style={{ padding: "5px 4px", textAlign: "right", color: p.text, fontVariantNumeric: "tabular-nums" }}>{s.count}</td>
                  <td style={{ padding: "5px 4px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{ flex: 1, height: 5, background: p.surface2, position: "relative" }}>
                        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(s.count / maxC) * 100}%`, background: c, opacity: 0.85 }} />
                      </div>
                      <span style={{ width: 30, textAlign: "right", color: p.dim, fontSize: 10, fontVariantNumeric: "tabular-nums" }}>{s.share.toFixed(1)}</span>
                    </div>
                  </td>
                  <td style={{ padding: "5px 10px", textAlign: "right", color: p.dim, fontVariantNumeric: "tabular-nums" }}>{s.last}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

// Tweaks Panel
function TweakSelect({ label, value, options, onChange, p }: { label: string; value: string; options: { value: string; label: string }[]; onChange: (v: string) => void; p: Palette }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 10.5, color: p.dim }}>
        <span>{label}</span>
      </div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          padding: "4px 8px",
          background: p.surface,
          border: `1px solid ${p.border}`,
          color: p.text,
          fontFamily: "var(--mono)",
          fontSize: 11,
          borderRadius: 4,
        }}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function TweaksPanel({ tweaks, setTweak, p }: { tweaks: TerminalTweaks; setTweak: (key: keyof TerminalTweaks, value: TerminalTweaks[keyof TerminalTweaks]) => void; p: Palette }) {
  return (
    <div
      style={{
        position: "fixed",
        right: 16,
        bottom: 16,
        zIndex: 2147483646,
        width: 260,
        background: p.surface,
        border: `1px solid ${p.border}`,
        borderRadius: 8,
        padding: 12,
        fontFamily: "var(--mono)",
        fontSize: 11,
      }}
    >
      <div style={{ color: p.accent, fontWeight: 600, marginBottom: 12, letterSpacing: ".08em" }}>TERMINAL TWEAKS</div>

      <TweakSelect
        label="Paleta"
        value={tweaks.palette}
        options={Object.keys(PALETTES).map((k) => ({ value: k, label: PALETTES[k].name }))}
        onChange={(v) => setTweak("palette", v as TerminalTweaks["palette"])}
        p={p}
      />

      <TweakSelect
        label="Mono"
        value={tweaks.mono}
        options={[
          { value: "ibm", label: "IBM Plex Mono" },
          { value: "jet", label: "JetBrains Mono" },
          { value: "geist", label: "Geist Mono" },
        ]}
        onChange={(v) => setTweak("mono", v as TerminalTweaks["mono"])}
        p={p}
      />

      <TweakSelect
        label="Layout"
        value={tweaks.layout}
        options={[
          { value: "grid", label: "3 colunas (terminal)" },
          { value: "wide", label: "2 colunas (editorial)" },
          { value: "three", label: "3 colunas iguais" },
          { value: "single", label: "Single feed" },
        ]}
        onChange={(v) => setTweak("layout", v as TerminalTweaks["layout"])}
        p={p}
      />

      <TweakSelect
        label="Hero"
        value={tweaks.hero}
        options={[
          { value: "ticker", label: "Status (candidatos)" },
          { value: "feed", label: "Top 3" },
          { value: "editorial", label: "Editorial" },
        ]}
        onChange={(v) => setTweak("hero", v as TerminalTweaks["hero"])}
        p={p}
      />

      <div style={{ marginTop: 8 }}>
        <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "default" }}>
          <input
            type="checkbox"
            checked={tweaks.showFunctionBar}
            onChange={(e) => setTweak("showFunctionBar", e.target.checked)}
          />
          <span style={{ color: p.dim }}>Barra F1–F12</span>
        </label>
        <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "default", marginTop: 6 }}>
          <input
            type="checkbox"
            checked={tweaks.blink}
            onChange={(e) => setTweak("blink", e.target.checked)}
          />
          <span style={{ color: p.dim }}>Piscar REC</span>
        </label>
      </div>
    </div>
  );
}

// Main App
export default function TerminalDashboard() {
  const [tweaks, setTweaks] = useState<TerminalTweaks>(DEFAULT_TWEAKS);
  const p = PALETTES[tweaks.palette] || PALETTES.onyx;
  const density = DENSITIES[tweaks.density] || DENSITIES.regular;
  const [query, setQuery] = useState("");
  const [time, setTime] = useState(() => fmtTime(new Date()));

  useEffect(() => {
    const i = setInterval(() => setTime(fmtTime(new Date())), 1000);
    return () => clearInterval(i);
  }, []);

  const setTweak = (key: keyof TerminalTweaks, value: TerminalTweaks[keyof TerminalTweaks]) => {
    setTweaks((prev) => ({ ...prev, [key]: value }));
  };

  const rootStyle: React.CSSProperties & Record<`--${string}`, string> = {
    "--bg": p.bg,
    "--surface": p.surface,
    "--surface2": p.surface2,
    "--border": p.border,
    "--text": p.text,
    "--dim": p.dim,
    "--muted": p.muted,
    "--accent": p.accent,
    "--up": p.up,
    "--down": p.down,
    "--mono": FONT_MONO[tweaks.mono] || FONT_MONO.ibm,
    "--sans": FONT_TEXT[tweaks.sans] || FONT_TEXT.inter,
    fontSize: density.fontSize,
    background: p.bg,
    color: p.text,
    fontFamily: "var(--sans)",
    minHeight: "100vh",
  };

  const cols = tweaks.layout === "wide" ? "1.4fr 1fr" : tweaks.layout === "three" ? "1fr 1fr 1fr" : "1.2fr 0.8fr 0.7fr";
  const gridGap = density.gap;

  return (
    <div style={rootStyle}>
      {tweaks.showFunctionBar && <FunctionBar p={p} time={time} />}
      <CommandBar p={p} query={query} setQuery={setQuery} />
      <TickerStrip p={p} items={TERMINAL_DATA.tickerItems} blink={tweaks.blink} />
      <HeroTickerStatus p={p} />

      <main style={{ padding: gridGap, display: "grid", gap: gridGap, gridTemplateColumns: tweaks.layout === "single" ? "1fr" : cols, gridAutoRows: "minmax(0, auto)" }}>
        {/* primary column */}
        <div style={{ display: "grid", gap: gridGap, gridTemplateRows: "auto auto", minHeight: 0 }}>
          <div style={{ minHeight: 480 }}>
            <PanelFila p={p} />
          </div>
          <div style={{ minHeight: 300 }}>
            <PanelHeat p={p} />
          </div>
        </div>

        {/* middle column */}
        <div style={{ display: "grid", gap: gridGap, minHeight: 0 }}>
          <div style={{ minHeight: 200 }}>
            <PanelPoll p={p} />
          </div>
          <div style={{ minHeight: 240 }}>
            <PanelSpectrum p={p} />
          </div>
          <div style={{ minHeight: 240 }}>
            <PanelAgenda p={p} />
          </div>
        </div>

        {/* right column */}
        {tweaks.layout !== "wide" && tweaks.layout !== "single" && (
          <div style={{ display: "grid", gap: gridGap, minHeight: 0 }}>
            <div style={{ minHeight: 200 }}>
              <PanelTreemap p={p} />
            </div>
            <div style={{ minHeight: 220 }}>
              <PanelAlerts p={p} blink={tweaks.blink} />
            </div>
            <div style={{ minHeight: 240 }}>
              <PanelSourcePulse p={p} />
            </div>
          </div>
        )}

        {(tweaks.layout === "wide" || tweaks.layout === "single") && (
          <div style={{ gridColumn: tweaks.layout === "single" ? "1" : "span 1", display: "grid", gap: gridGap, gridTemplateColumns: tweaks.layout === "single" ? "1fr 1fr" : "1fr", minHeight: 0 }}>
            <div style={{ minHeight: 220 }}>
              <PanelTreemap p={p} />
            </div>
            <div style={{ minHeight: 220 }}>
              <PanelAlerts p={p} blink={tweaks.blink} />
            </div>
            {tweaks.layout === "single" && (
              <div style={{ gridColumn: "1 / -1" }}>
                <PanelSourcePulse p={p} />
              </div>
            )}
          </div>
        )}
      </main>

      <StatusBar p={p} time={time} />
      <TweaksPanel tweaks={tweaks} setTweak={setTweak} p={p} />
    </div>
  );
}

// Fix reference to p in TweaksPanel
const TweakSelect2 = TweakSelect;