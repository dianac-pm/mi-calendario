"use client";

import { useState, useEffect, useCallback } from "react";
import { CalendarConfig, ThemeName, WeekInterval, Hemisphere, DEFAULT_CONFIG, THEMES } from "../types";


function loadConfig(): CalendarConfig {
  if (typeof window === "undefined") return DEFAULT_CONFIG;
  try {
    const raw = localStorage.getItem("cal-config");
    return raw ? { ...DEFAULT_CONFIG, ...JSON.parse(raw) } : DEFAULT_CONFIG;
  } catch {
    return DEFAULT_CONFIG;
  }
}

function saveConfig(config: CalendarConfig) {
  if (typeof window === "undefined") return;
  localStorage.setItem("cal-config", JSON.stringify(config));
}

export function useTheme() {
  const [config, setConfig] = useState<CalendarConfig>(DEFAULT_CONFIG);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = loadConfig();
    setConfig(saved);
    setMounted(true);
  }, []);

  // Aplica el color acento al documento
  useEffect(() => {
    if (!mounted) return;
    const theme = THEMES.find((t) => t.name === config.theme);
    if (theme) {
      document.documentElement.style.setProperty("--accent", theme.color);
    }
  }, [config.theme, mounted]);

  const setCharacter = useCallback((character: string) => {
    setConfig((prev) => {
      const next = { ...prev, character };
      saveConfig(next);
      return next;
    });
  }, []);

  const setTheme = useCallback((theme: ThemeName) => {
    setConfig((prev) => {
      const next = { ...prev, theme };
      saveConfig(next);
      return next;
    });
  }, []);

  const setBwMode = useCallback((bwMode: boolean) => {
    setConfig((prev) => {
      const next = { ...prev, bwMode };
      saveConfig(next);
      return next;
    });
  }, []);

  const setWeekInterval = useCallback((weekInterval: WeekInterval) => {
    setConfig((prev) => {
      const next = { ...prev, weekInterval };
      saveConfig(next);
      return next;
    });
  }, []);

  const setHemisphere = useCallback((hemisphere: Hemisphere) => {
    setConfig((prev) => {
      const next = { ...prev, hemisphere };
      saveConfig(next);
      return next;
    });
  }, []);

  const setShowWeekDates = useCallback((showWeekDates: boolean) => {
    setConfig((prev) => {
      const next = { ...prev, showWeekDates };
      saveConfig(next);
      return next;
    });
  }, []);

  return {
    config,
    mounted,
    setCharacter,
    setTheme,
    setBwMode,
    setWeekInterval,
    setHemisphere,
    setShowWeekDates,
  };
}
