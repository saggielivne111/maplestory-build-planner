"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { classBuilds, getClassBuild } from "@/lib/buildData";
import { ClassName, JobPath } from "@/lib/types";

function pathNameForLevel(path: JobPath, level: number): string {
  if (level >= 120) return path.name;
  if (level >= 70) return path.third ?? path.name;
  return path.second ?? path.name;
}

export default function HomePage() {
  return (
    <Suspense>
      <HomePageContent />
    </Suspense>
  );
}

function HomePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedClass, setSelectedClass] = useState<ClassName | null>(null);
  const [hoveredClass, setHoveredClass] = useState<ClassName | null>(null);
  const [level, setLevel] = useState("");
  const [selectedPath, setSelectedPath] = useState("");

  // Pre-fill Quick Start from share link params (?class=warrior&level=45&path=fighter)
  useEffect(() => {
    const cls = searchParams.get("class") as ClassName | null;
    const lvl = searchParams.get("level") ?? "";
    const path = searchParams.get("path") ?? "";
    if (cls && classBuilds.some((c) => c.id === cls)) {
      setSelectedClass(cls);
    }
    if (lvl) setLevel(lvl);
    if (path) setSelectedPath(path);
  }, []);
  const [copied, setCopied] = useState(false);

  const handleClassClick = (id: ClassName) => {
    setSelectedClass(id);
    setSelectedPath("");
    router.push(`/${id}`);
  };

  const handleClassChange = (id: ClassName | "") => {
    setSelectedClass(id || null);
    setSelectedPath("");
  };

  const buildShareUrl = () => {
    if (!selectedClass) return null;
    const lvl = parseInt(level);
    if (isNaN(lvl) || lvl < 1 || lvl > 200) return null;
    const pathParam = selectedPath ? `&path=${selectedPath}` : "";
    const path = `/?class=${selectedClass}&level=${lvl}${pathParam}`;
    return typeof window !== "undefined" ? `${window.location.origin}${path}` : path;
  };

  const handleQuickStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClass) return;
    const lvl = parseInt(level);
    if (isNaN(lvl) || lvl < 1 || lvl > 200) return;
    const pathParam = selectedPath ? `&path=${selectedPath}` : "";
    router.push(`/${selectedClass}?level=${lvl}${pathParam}`);
  };

  const handleCopyLink = async () => {
    const url = buildShareUrl();
    if (!url) return;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeClass = hoveredClass ?? selectedClass;
  const activeClassData = activeClass ? classBuilds.find((c) => c.id === activeClass) : null;

  // Job paths for the selected class in Quick Start
  const selectedClassBuild = selectedClass ? getClassBuild(selectedClass) : null;
  const availablePaths = selectedClassBuild?.jobPaths ?? [];
  const needsPath = availablePaths.length > 0 && parseInt(level) >= 30;

  const canSubmit = selectedClass && level && (!needsPath || selectedPath);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--maple-bg)" }}>
      {/* Header */}
      <header
        style={{
          backgroundColor: "var(--maple-surface)",
          borderBottom: "1px solid var(--maple-border)",
          padding: "20px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: "var(--font-rajdhani), sans-serif",
              fontSize: "28px",
              fontWeight: 700,
              color: "var(--maple-accent)",
              letterSpacing: "3px",
              textTransform: "uppercase",
            }}
          >
            🍁 MapleStory Build Planner
          </h1>
          <p style={{ fontSize: "12px", color: "var(--maple-text-muted)", letterSpacing: "2px", marginTop: "2px" }}>
            PRE-BIG BANG CLASSIC EDITION
          </p>
        </div>
      </header>

      <main style={{ maxWidth: "960px", margin: "0 auto", padding: "48px 24px" }}>

        {/* Hero — character creation style */}
        <div
          style={{
            height: "140px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            marginBottom: "32px",
            paddingLeft: "4px",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-rajdhani), sans-serif",
              fontSize: "11px",
              letterSpacing: "4px",
              color: "var(--maple-gold)",
              textTransform: "uppercase",
              marginBottom: "10px",
              fontWeight: 600,
            }}
          >
            Select Your Class
          </div>
          <h2
            style={{
              fontFamily: "var(--font-rajdhani), sans-serif",
              fontSize: "52px",
              fontWeight: 700,
              color: activeClassData ? "var(--maple-text)" : "var(--maple-border)",
              letterSpacing: "2px",
              textTransform: "uppercase",
              lineHeight: 1,
              transition: "color 0.15s",
              marginBottom: "12px",
            }}
          >
            {activeClassData ? activeClassData.name : "———"}
          </h2>
          <div style={{ height: "1px", backgroundColor: "var(--maple-gold)", opacity: 0.35, maxWidth: "320px" }} />
        </div>

        {/* Class Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: "14px",
            marginBottom: "56px",
          }}
          className="class-grid"
        >
          {classBuilds.map((cls) => {
            const isActive = selectedClass === cls.id;
            return (
              <button
                key={cls.id}
                onClick={() => handleClassClick(cls.id)}
                onMouseEnter={() => setHoveredClass(cls.id)}
                onMouseLeave={() => setHoveredClass(null)}
                style={{
                  backgroundColor: isActive ? "var(--maple-surface-2)" : "var(--maple-surface)",
                  border: `1px solid ${isActive ? "var(--maple-accent)" : "var(--maple-border)"}`,
                  borderRadius: "6px",
                  padding: "16px 10px 12px",
                  textAlign: "center",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  boxShadow: isActive ? "0 0 16px rgba(88,196,246,0.2)" : "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                {/* Class icon */}
                <div
                  style={{
                    width: "64px",
                    height: "72px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "10px",
                    fontSize: "42px",
                    lineHeight: 1,
                  }}
                >
                  {cls.icon}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-rajdhani), sans-serif",
                    fontSize: "15px",
                    fontWeight: 700,
                    color: isActive ? "var(--maple-accent)" : "var(--maple-text-muted)",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                  }}
                >
                  {cls.name}
                </div>
                <div style={{ fontSize: "11px", color: "var(--maple-text-muted)", marginTop: "4px" }}>
                  {cls.primaryStat}
                </div>
              </button>
            );
          })}
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid var(--maple-border)", margin: "0 0 48px 0" }} />

        {/* Quick Start */}
        <div
          style={{
            backgroundColor: "var(--maple-surface)",
            border: "1px solid var(--maple-border)",
            borderRadius: "6px",
            padding: "32px",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-rajdhani), sans-serif",
              fontSize: "11px",
              letterSpacing: "3px",
              color: "var(--maple-gold)",
              textTransform: "uppercase",
              marginBottom: "16px",
              fontWeight: 600,
            }}
          >
            ⚡ Quick Start
          </div>
          <p style={{ color: "var(--maple-text-muted)", fontSize: "14px", marginBottom: "24px" }}>
            Already playing? Select your class and enter your current level to jump straight to your next skill allocation.
          </p>
          <form onSubmit={handleQuickStart}>
            <div style={{ display: "flex", gap: "12px", alignItems: "flex-end", flexWrap: "wrap", marginBottom: needsPath ? "16px" : "0" }}>
              <div style={{ flex: "1", minWidth: "160px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "11px",
                    letterSpacing: "2px",
                    color: "var(--maple-text-muted)",
                    textTransform: "uppercase",
                    marginBottom: "8px",
                    fontFamily: "var(--font-rajdhani), sans-serif",
                  }}
                >
                  Class
                </label>
                <select
                  value={selectedClass ?? ""}
                  onChange={(e) => handleClassChange(e.target.value as ClassName | "")}
                  style={{
                    width: "100%",
                    backgroundColor: "var(--maple-bg)",
                    border: "1px solid var(--maple-border)",
                    borderRadius: "4px",
                    color: "var(--maple-text)",
                    padding: "10px 14px",
                    fontSize: "14px",
                    fontFamily: "var(--font-inter), sans-serif",
                  }}
                >
                  <option value="">Select class…</option>
                  {classBuilds.map((cls) => (
                    <option key={cls.id} value={cls.id}>
                      {cls.icon} {cls.name}
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ flex: "1", minWidth: "120px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "11px",
                    letterSpacing: "2px",
                    color: "var(--maple-text-muted)",
                    textTransform: "uppercase",
                    marginBottom: "8px",
                    fontFamily: "var(--font-rajdhani), sans-serif",
                  }}
                >
                  Current Level
                </label>
                <input
                  type="number"
                  min="1"
                  max="200"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  placeholder="e.g. 45"
                  style={{
                    width: "100%",
                    backgroundColor: "var(--maple-bg)",
                    border: "1px solid var(--maple-border)",
                    borderRadius: "4px",
                    color: "var(--maple-text)",
                    padding: "10px 14px",
                    fontSize: "14px",
                    fontFamily: "var(--font-inter), sans-serif",
                  }}
                />
              </div>
              <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                <button
                  type="submit"
                  disabled={!canSubmit}
                  style={{
                    backgroundColor: canSubmit ? "var(--maple-accent)" : "var(--maple-border)",
                    color: canSubmit ? "#080c14" : "var(--maple-text-muted)",
                    border: "none",
                    borderRadius: "4px",
                    padding: "10px 24px",
                    fontSize: "14px",
                    fontWeight: 700,
                    fontFamily: "var(--font-rajdhani), sans-serif",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    cursor: canSubmit ? "pointer" : "not-allowed",
                    transition: "all 0.2s",
                    whiteSpace: "nowrap",
                  }}
                >
                  Go to My Level →
                </button>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  disabled={!canSubmit}
                  title="Copy shareable link"
                  style={{
                    backgroundColor: copied ? "var(--maple-gold)" : "var(--maple-surface)",
                    color: copied ? "#080c14" : canSubmit ? "var(--maple-text-muted)" : "var(--maple-border)",
                    border: `1px solid ${copied ? "var(--maple-gold)" : canSubmit ? "var(--maple-border)" : "var(--maple-border)"}`,
                    borderRadius: "4px",
                    padding: "10px 14px",
                    fontSize: "14px",
                    cursor: canSubmit ? "pointer" : "not-allowed",
                    transition: "all 0.2s",
                    whiteSpace: "nowrap",
                    fontFamily: "var(--font-rajdhani), sans-serif",
                    fontWeight: 700,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                  }}
                >
                  {copied ? "✓ Copied!" : "🔗 Share"}
                </button>
              </div>
            </div>

            {/* Job Path selector — appears once class is chosen and level ≥ 30 */}
            {needsPath && (
              <div
                style={{
                  backgroundColor: "var(--maple-bg)",
                  border: "1px solid var(--maple-border)",
                  borderRadius: "6px",
                  padding: "16px 20px",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    letterSpacing: "2px",
                    color: "var(--maple-gold)",
                    textTransform: "uppercase",
                    fontFamily: "var(--font-rajdhani), sans-serif",
                    fontWeight: 600,
                    marginBottom: "12px",
                  }}
                >
                  Job Path
                </div>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  {availablePaths.map((path) => {
                    const lvl = parseInt(level) || 30;
                    const label = pathNameForLevel(path, lvl);
                    return (
                      <button
                        key={path.id}
                        type="button"
                        onClick={() => setSelectedPath(path.id)}
                        style={{
                          backgroundColor: selectedPath === path.id ? "var(--maple-accent-dim)" : "var(--maple-surface)",
                          border: `1px solid ${selectedPath === path.id ? "var(--maple-accent)" : "var(--maple-border)"}`,
                          color: selectedPath === path.id ? "var(--maple-accent)" : "var(--maple-text-muted)",
                          padding: "8px 20px",
                          borderRadius: "6px",
                          fontSize: "14px",
                          cursor: "pointer",
                          fontWeight: 600,
                          fontFamily: "var(--font-rajdhani), sans-serif",
                          letterSpacing: "1px",
                          textTransform: "uppercase",
                          transition: "all 0.15s",
                        }}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
                {!selectedPath && (
                  <div style={{ fontSize: "12px", color: "var(--maple-text-muted)", marginTop: "10px", fontStyle: "italic" }}>
                    Choose your 2nd job path to continue
                  </div>
                )}
              </div>
            )}
          </form>
        </div>
      </main>

      <style>{`
        @media (max-width: 640px) {
          .class-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (max-width: 400px) {
          .class-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </div>
  );
}
