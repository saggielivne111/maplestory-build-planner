"use client";

import { useState, useEffect, useCallback } from "react";

export function useProgress(classId: string, variantId: string, pathId?: string) {
  const key = pathId
    ? `maple-progress-${classId}-${variantId}-${pathId}`
    : `maple-progress-${classId}-${variantId}`;
  const [checked, setChecked] = useState<Set<number>>(new Set());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(key);
      if (stored) {
        setChecked(new Set(JSON.parse(stored) as number[]));
      }
    } catch {
      // ignore localStorage errors
    }
  }, [key]);

  const toggle = useCallback(
    (level: number) => {
      setChecked((prev) => {
        const next = new Set(prev);
        if (next.has(level)) {
          next.delete(level);
        } else {
          next.add(level);
        }
        try {
          localStorage.setItem(key, JSON.stringify([...next]));
        } catch {
          // ignore
        }
        return next;
      });
    },
    [key]
  );

  const clearAll = useCallback(() => {
    setChecked(new Set());
    try {
      localStorage.removeItem(key);
    } catch {
      // ignore
    }
  }, [key]);

  return { checked, toggle, clearAll, mounted };
}
