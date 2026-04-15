"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import { getClassBuild } from "@/lib/buildData";
import { useProgress } from "@/hooks/useProgress";

export default function ClassPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const className = params.className as string;
  const targetLevel = searchParams.get("level") ? parseInt(searchParams.get("level")!) : null;

  const build = getClassBuild(className);
  const [activeVariant, setActiveVariant] = useState(build?.apVariants[0]?.id ?? "");
  // Honour ?path= from Quick Start, fall back to first path
  const urlPath = searchParams.get("path") ?? "";
  const defaultPath = urlPath && build?.jobPaths?.some((p) => p.id === urlPath)
    ? urlPath
    : (build?.jobPaths?.[0]?.id ?? "");
  const [selectedPath, setSelectedPath] = useState(defaultPath);
  const { checked, toggle, clearAll, mounted } = useProgress(className, activeVariant);
  const targetRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to target level section
  useEffect(() => {
    if (targetLevel && targetRef.current) {
      setTimeout(() => {
        targetRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    }
  }, [targetLevel]);

  if (!build) {
    return (
      <div style={{ minHeight: "100vh", backgroundColor: "var(--maple-bg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "var(--maple-text-muted)", fontSize: "18px" }}>Class not found.</p>
          <button onClick={() => router.push("/")} style={{ marginTop: "16px", color: "var(--maple-accent)", background: "none", border: "none", cursor: "pointer", fontSize: "14px" }}>
            ← Back to class select
          </button>
        </div>
      </div>
    );
  }

  const activeVariantData = build.apVariants.find((v) => v.id === activeVariant);

  // Resolve which tiers to display: path-specific or flat
  const activePathData = build.jobPaths?.find((p) => p.id === selectedPath);
  const activeTiers = activePathData?.jobTiers ?? build.jobTiers ?? [];

  function getTierForLevel(level: number): string {
    for (const tier of activeTiers) {
      const entries = tier.entries;
      const min = entries[0]?.level ?? 0;
      const max = entries[entries.length - 1]?.level ?? 200;
      if (level >= min && level <= max) return tier.tier;
    }
    return "1st";
  }

  const activeTierForTarget = targetLevel ? getTierForLevel(targetLevel) : null;

  return (
    <div data-class={className} style={{ minHeight: "100vh", backgroundColor: "var(--maple-bg)" }}>
      {/* Header */}
      <header
        style={{
          backgroundColor: "var(--maple-surface)",
          borderBottom: "1px solid var(--maple-border)",
          padding: "16px 40px",
          display: "flex",
          alignItems: "center",
          gap: "24px",
        }}
      >
        <button
          onClick={() => router.push("/")}
          style={{
            color: "var(--maple-text-muted)",
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "14px",
            fontFamily: "var(--font-rajdhani), sans-serif",
            letterSpacing: "1px",
          }}
        >
          ← BACK
        </button>
        <div style={{ height: "20px", width: "1px", backgroundColor: "var(--maple-border)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: "32px", lineHeight: 1 }}>{build.icon}</span>
          <span
            style={{
              fontFamily: "var(--font-rajdhani), sans-serif",
              fontSize: "22px",
              fontWeight: 700,
              color: "var(--class-color)",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            {build.name} Build Guide
          </span>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "12px" }}>
          {mounted && checked.size > 0 && (
            <button
              onClick={clearAll}
              style={{
                color: "var(--maple-text-muted)",
                background: "none",
                border: "1px solid var(--maple-border)",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "12px",
                padding: "4px 12px",
                fontFamily: "var(--font-rajdhani), sans-serif",
                letterSpacing: "1px",
              }}
            >
              RESET PROGRESS
            </button>
          )}
          {mounted && checked.size > 0 && (
            <span style={{ fontSize: "12px", color: "var(--maple-accent)" }}>
              {checked.size} levels done
            </span>
          )}
        </div>
      </header>

      <main style={{ maxWidth: "960px", margin: "0 auto", padding: "40px 24px" }}>
        {/* Class description */}
        <p style={{ color: "var(--maple-text-muted)", fontSize: "14px", marginBottom: "32px" }}>
          {build.description}
        </p>

        {/* AP Variant Selector */}
        <div
          style={{
            fontFamily: "var(--font-rajdhani), sans-serif",
            fontSize: "11px",
            letterSpacing: "3px",
            color: "var(--maple-accent)",
            textTransform: "uppercase",
            marginBottom: "12px",
            fontWeight: 600,
          }}
        >
          AP Build Variant
        </div>
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
          {build.apVariants.map((variant) => (
            <button
              key={variant.id}
              onClick={() => setActiveVariant(variant.id)}
              style={{
                backgroundColor: activeVariant === variant.id ? "var(--class-glow)" : "var(--maple-surface)",
                border: `1px solid ${activeVariant === variant.id ? "var(--class-color)" : "var(--maple-border)"}`,
                color: activeVariant === variant.id ? "var(--class-color)" : "var(--maple-text-muted)",
                padding: "10px 24px",
                borderRadius: "6px",
                fontSize: "14px",
                cursor: "pointer",
                fontWeight: 600,
                fontFamily: "var(--font-rajdhani), sans-serif",
                letterSpacing: "1px",
                textTransform: "uppercase",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              {variant.name}
              {variant.recommended && (
                <span
                  style={{
                    fontSize: "10px",
                    backgroundColor: "var(--maple-gold)",
                    color: "#080c14",
                    borderRadius: "3px",
                    padding: "2px 6px",
                    fontWeight: 700,
                  }}
                >
                  REC
                </span>
              )}
            </button>
          ))}
        </div>

        {/* AP Rule Box */}
        {activeVariantData && (
          <div
            style={{
              backgroundColor: "var(--maple-surface)",
              border: "1px solid var(--maple-border)",
              borderLeft: "3px solid var(--maple-gold)",
              borderRadius: "8px",
              padding: "18px 20px",
              marginBottom: "40px",
              fontSize: "14px",
              color: "var(--maple-text-muted)",
              lineHeight: "1.8",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-rajdhani), sans-serif",
                fontSize: "11px",
                letterSpacing: "2px",
                color: "var(--maple-accent)",
                textTransform: "uppercase",
                fontWeight: 600,
                marginBottom: "8px",
              }}
            >
              ⚡ AP RULE — {activeVariantData.name.toUpperCase()}
            </div>
            {activeVariantData.rule}
          </div>
        )}

        {/* AP Level Breakdown */}
        {activeVariantData?.apLevelNotes && activeVariantData.apLevelNotes.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <div
              style={{
                fontFamily: "var(--font-rajdhani), sans-serif",
                fontSize: "11px",
                letterSpacing: "2px",
                color: "var(--maple-text-muted)",
                textTransform: "uppercase",
                fontWeight: 600,
                marginBottom: "8px",
              }}
            >
              AP Allocation by Level
            </div>
            <div
              style={{
                backgroundColor: "var(--maple-surface)",
                border: "1px solid var(--maple-border)",
                borderRadius: "8px",
                overflow: "hidden",
              }}
            >
              {activeVariantData.apLevelNotes.map((note, i) => (
                <div
                  key={i}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "140px 1fr auto",
                    padding: "10px 16px",
                    borderTop: i === 0 ? "none" : "1px solid var(--maple-border)",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-rajdhani), sans-serif",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "var(--maple-accent)",
                      letterSpacing: "1px",
                    }}
                  >
                    {note.levelRange}
                  </div>
                  <div style={{ fontSize: "13px", color: "var(--maple-text)" }}>{note.allocation}</div>
                  {note.statGoal && (
                    <div
                      style={{
                        fontSize: "11px",
                        color: "var(--maple-text-muted)",
                        fontStyle: "italic",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {note.statGoal}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Job Path Selector */}
        {build.jobPaths && build.jobPaths.length > 0 && (
          <div style={{ marginBottom: "32px" }}>
            <div
              style={{
                fontFamily: "var(--font-rajdhani), sans-serif",
                fontSize: "11px",
                letterSpacing: "3px",
                color: "var(--maple-accent)",
                textTransform: "uppercase",
                marginBottom: "12px",
                fontWeight: 600,
              }}
            >
              Job Path
            </div>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "12px" }}>
              {build.jobPaths.map((path) => (
                <button
                  key={path.id}
                  onClick={() => setSelectedPath(path.id)}
                  style={{
                    backgroundColor: selectedPath === path.id ? "var(--class-glow)" : "var(--maple-surface)",
                    border: `1px solid ${selectedPath === path.id ? "var(--class-color)" : "var(--maple-border)"}`,
                    color: selectedPath === path.id ? "var(--class-color)" : "var(--maple-text-muted)",
                    padding: "10px 24px",
                    borderRadius: "6px",
                    fontSize: "14px",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontFamily: "var(--font-rajdhani), sans-serif",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                  }}
                >
                  {path.name}
                </button>
              ))}
            </div>
            {activePathData?.description && (
              <div
                style={{
                  fontSize: "13px",
                  color: "var(--maple-text-muted)",
                  fontStyle: "italic",
                  paddingLeft: "4px",
                }}
              >
                {activePathData.description}
              </div>
            )}
          </div>
        )}

        {/* Build Path Note */}
        {build.buildPathNote && (
          <div
            style={{
              backgroundColor: "var(--maple-surface)",
              border: "1px solid var(--maple-border)",
              borderRadius: "6px",
              padding: "12px 16px",
              marginBottom: "32px",
              fontSize: "13px",
              color: "var(--maple-text-muted)",
            }}
          >
            📋 <strong style={{ color: "var(--maple-text)" }}>Build Path Note:</strong> {build.buildPathNote}
          </div>
        )}

        {/* Quick Jump Buttons */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "32px", flexWrap: "wrap" }}>
          <span
            style={{
              fontSize: "11px",
              letterSpacing: "2px",
              color: "var(--maple-text-muted)",
              textTransform: "uppercase",
              fontFamily: "var(--font-rajdhani), sans-serif",
              alignSelf: "center",
            }}
          >
            Jump to:
          </span>
          {activeTiers.map((tier) => (
            <a
              key={tier.tier}
              href={`#tier-${tier.tier.replace(/\s/g, "")}`}
              style={{
                backgroundColor: "var(--maple-surface)",
                border: "1px solid var(--maple-border)",
                color: "var(--maple-text-muted)",
                padding: "6px 16px",
                borderRadius: "4px",
                fontSize: "13px",
                textDecoration: "none",
                fontFamily: "var(--font-rajdhani), sans-serif",
                fontWeight: 600,
                letterSpacing: "1px",
              }}
            >
              {tier.tier} JOB · {tier.levelRange}
            </a>
          ))}
        </div>

        {/* SP Build Tiers */}
        {activeTiers.map((tier) => {
          const isTargetTier = activeTierForTarget === tier.tier;
          const tierTotal = tier.entries.length;
          const tierDone = mounted ? tier.entries.filter((e) => checked.has(e.level)).length : 0;
          const tierPct = tierTotal > 0 ? Math.round((tierDone / tierTotal) * 100) : 0;
          return (
            <div
              key={tier.tier}
              id={`tier-${tier.tier.replace(/\s/g, "")}`}
              ref={isTargetTier ? targetRef : undefined}
              style={{ marginBottom: "48px" }}
            >
              {/* Tier Header */}
              <div
                style={{
                  marginBottom: "16px",
                  paddingBottom: "12px",
                  borderBottom: "1px solid rgba(200,169,74,0.3)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "8px" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-rajdhani), sans-serif",
                      fontSize: "18px",
                      fontWeight: 700,
                      color: "var(--class-color)",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                    }}
                  >
                    {tier.tier} Job SP Build
                  </div>
                  <div style={{ fontSize: "13px", color: "var(--maple-text-muted)" }}>{tier.levelRange}</div>
                  {tier.pathNote && (
                    <div
                      style={{
                        fontSize: "12px",
                        color: "var(--maple-text-muted)",
                        backgroundColor: "var(--maple-surface)",
                        border: "1px solid var(--maple-border)",
                        borderRadius: "4px",
                        padding: "2px 10px",
                      }}
                    >
                      {tier.pathNote}
                    </div>
                  )}
                  <div style={{ marginLeft: "auto", fontSize: "12px", color: tierDone === tierTotal && tierTotal > 0 ? "var(--maple-accent)" : "var(--maple-text-muted)", whiteSpace: "nowrap" }}>
                    {mounted ? `${tierDone} / ${tierTotal}` : `0 / ${tierTotal}`}
                  </div>
                </div>
                {/* Progress bar */}
                <div style={{ height: "3px", backgroundColor: "var(--maple-border)", borderRadius: "2px", overflow: "hidden" }}>
                  <div
                    style={{
                      height: "100%",
                      width: `${tierPct}%`,
                      backgroundColor: "var(--class-color)",
                      opacity: tierPct === 100 ? 1 : 0.5,
                      borderRadius: "2px",
                      transition: "width 0.3s ease",
                    }}
                  />
                </div>
              </div>

              {/* Build Table */}
              <div
                style={{
                  backgroundColor: "var(--maple-surface)",
                  border: "1px solid var(--maple-border)",
                  borderRadius: "10px",
                  overflow: "hidden",
                }}
              >
                {/* Table Header */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "90px 1fr 150px 44px",
                    padding: "14px 24px",
                    backgroundColor: "var(--maple-surface-2)",
                    fontSize: "11px",
                    letterSpacing: "2px",
                    color: "var(--maple-accent)",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    fontFamily: "var(--font-rajdhani), sans-serif",
                  }}
                  className="build-table-header"
                >
                  <span>Level</span>
                  <span>Skill</span>
                  <span>SP Allocation</span>
                  <span>Done</span>
                </div>

                {/* Rows */}
                {tier.entries.map((entry) => {
                  const isDone = mounted && checked.has(entry.level);
                  const isTarget = targetLevel === entry.level;
                  return (
                    <div
                      key={entry.level}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "90px 1fr 150px 44px",
                        padding: "16px 24px",
                        borderTop: "1px solid var(--maple-border)",
                        alignItems: "center",
                        opacity: isDone ? 0.45 : 1,
                        textDecoration: isDone ? "line-through" : "none",
                        backgroundColor: isTarget ? "rgba(88,196,246,0.05)" : "transparent",
                        outline: isTarget ? "1px solid var(--maple-accent)" : "none",
                        transition: "opacity 0.15s",
                      }}
                      className="build-row"
                    >
                      <div
                        style={{
                          fontFamily: "var(--font-rajdhani), sans-serif",
                          fontSize: "15px",
                          fontWeight: 700,
                          color: isDone ? "var(--maple-text-muted)" : "var(--maple-accent)",
                          letterSpacing: "1px",
                        }}
                      >
                        Lv. {entry.level}
                        {isTarget && (
                          <span style={{ marginLeft: "6px", fontSize: "10px", color: "var(--maple-accent)", backgroundColor: "rgba(88,196,246,0.15)", borderRadius: "3px", padding: "1px 5px" }}>
                            YOU
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: "14px", color: "var(--maple-text)", fontWeight: 500 }}>
                        {entry.skill}
                        {entry.note && (
                          <div style={{ fontSize: "12px", color: "var(--maple-text-muted)", marginTop: "2px", fontStyle: "italic", textDecoration: "none" }}>
                            {entry.note}
                          </div>
                        )}
                      </div>
                      <div style={{ fontSize: "13px", color: "var(--maple-sp)" }}>
                        {entry.spDelta > 0 ? `+${entry.spDelta} SP` : "—"}
                        {entry.spDelta > 0 && (
                          <span style={{ color: "var(--maple-text-muted)", marginLeft: "4px" }}>
                            (Total: {entry.runningTotal})
                          </span>
                        )}
                      </div>
                      <div
                        onClick={() => toggle(entry.level)}
                        style={{
                          width: "20px",
                          height: "20px",
                          border: `2px solid ${isDone ? "var(--maple-accent)" : "var(--maple-border)"}`,
                          borderRadius: "4px",
                          cursor: "pointer",
                          backgroundColor: isDone ? "var(--maple-accent)" : "transparent",
                          transition: "all 0.15s",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {isDone && <span style={{ color: "#080c14", fontSize: "12px", fontWeight: 700 }}>✓</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </main>

      <style>{`
        @media (max-width: 640px) {
          .build-table-header {
            grid-template-columns: 70px 1fr 100px 36px !important;
            padding: 10px 12px !important;
          }
          .build-row {
            grid-template-columns: 70px 1fr 100px 36px !important;
            padding: 12px 12px !important;
          }
        }
      `}</style>
    </div>
  );
}
