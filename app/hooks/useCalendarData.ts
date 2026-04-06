"use client";

import { useState, useCallback } from "react";
import { CellData } from "../types";

function getKey(key: string): CellData {
  if (typeof window === "undefined") return { stickers: [], note: "" };
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : { stickers: [], note: "" };
  } catch {
    return { stickers: [], note: "" };
  }
}

function setKey(key: string, data: CellData) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(data));
}

export function useCalendarData() {
  // Usamos un contador para forzar re-renders cuando cambia localStorage
  const [, setVersion] = useState(0);
  const refresh = useCallback(() => setVersion((v) => v + 1), []);

  /** Clave mensual: m-{year}-{month}-{day} */
  const getMonthCell = useCallback(
    (year: number, month: number, day: number): CellData =>
      getKey(`m-${year}-${month}-${day}`),
    []
  );

  const setMonthCell = useCallback(
    (year: number, month: number, day: number, data: CellData) => {
      setKey(`m-${year}-${month}-${day}`, data);
      refresh();
    },
    [refresh]
  );

  /** Clave semanal libre: ws-{year}-{month}-{day} */
  const getWeekFreeCell = useCallback(
    (year: number, month: number, day: number): CellData =>
      getKey(`ws-${year}-${month}-${day}`),
    []
  );

  const setWeekFreeCell = useCallback(
    (year: number, month: number, day: number, data: CellData) => {
      setKey(`ws-${year}-${month}-${day}`, data);
      refresh();
    },
    [refresh]
  );

  /** Clave semanal con tiempo: wt-{year}-{month}-{day}-{time} */
  const getWeekTimeCell = useCallback(
    (year: number, month: number, day: number, time: string): CellData =>
      getKey(`wt-${year}-${month}-${day}-${time}`),
    []
  );

  const setWeekTimeCell = useCallback(
    (year: number, month: number, day: number, time: string, data: CellData) => {
      setKey(`wt-${year}-${month}-${day}-${time}`, data);
      refresh();
    },
    [refresh]
  );

  /** Clave anual texto: ann-{year}-{month} */
  const getAnnualNote = useCallback(
    (year: number, month: number): string => {
      if (typeof window === "undefined") return "";
      return localStorage.getItem(`ann-${year}-${month}`) ?? "";
    },
    []
  );

  const setAnnualNote = useCallback(
    (year: number, month: number, text: string) => {
      if (typeof window === "undefined") return;
      localStorage.setItem(`ann-${year}-${month}`, text);
      refresh();
    },
    [refresh]
  );

  /** Clave anual stickers: ann-s-{year}-{month} */
  const getAnnualStickers = useCallback(
    (year: number, month: number): string[] => {
      if (typeof window === "undefined") return [];
      try {
        const raw = localStorage.getItem(`ann-s-${year}-${month}`);
        return raw ? JSON.parse(raw) : [];
      } catch {
        return [];
      }
    },
    []
  );

  const setAnnualStickers = useCallback(
    (year: number, month: number, stickers: string[]) => {
      if (typeof window === "undefined") return;
      localStorage.setItem(`ann-s-${year}-${month}`, JSON.stringify(stickers));
      refresh();
    },
    [refresh]
  );

  return {
    getMonthCell,
    setMonthCell,
    getWeekFreeCell,
    setWeekFreeCell,
    getWeekTimeCell,
    setWeekTimeCell,
    getAnnualNote,
    setAnnualNote,
    getAnnualStickers,
    setAnnualStickers,
  };
}
