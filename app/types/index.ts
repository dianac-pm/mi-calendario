export interface CellData {
  stickers: string[];
  note: string;
}

export type WeekInterval = "free" | "60" | "30" | "15";

export type ThemeName = "mint" | "peach" | "lavender" | "sky" | "rose" | "amber";

export interface Theme {
  name: ThemeName;
  color: string;
  label: string;
}

export type Hemisphere = "north" | "south";

export interface CalendarConfig {
  character: string;
  theme: ThemeName;
  bwMode: boolean;
  weekInterval: WeekInterval;
  hemisphere: Hemisphere;
  showWeekDates: boolean;
}

export type ActiveView = "month" | "year" | "week";

export const THEMES: Theme[] = [
  { name: "mint",     color: "#4caf7d", label: "Verde" },
  { name: "peach",    color: "#e07850", label: "Durazno" },
  { name: "lavender", color: "#8c6bbf", label: "Lavanda" },
  { name: "sky",      color: "#3a8cd4", label: "Cielo" },
  { name: "rose",     color: "#d44a80", label: "Rosa" },
  { name: "amber",    color: "#c89010", label: "Ámbar" },
];

export const CHARACTERS = [
  { emoji: "🐶", label: "Perro" },
  { emoji: "🐱", label: "Gato" },
  { emoji: "🐰", label: "Conejo" },
  { emoji: "🐒", label: "Mono" },
  { emoji: "🦄", label: "Unicornio" },
  { emoji: "🐻", label: "Oso" },
  { emoji: "🦁", label: "León" },
  { emoji: "🦖", label: "T-Rex" },
];

export const MONTH_NAMES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

export const DAY_NAMES = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

export const MONTH_COLORS = [
  "#f8c8d4", "#fce0b0", "#d4f0c0", "#c8e8f8",
  "#e0d0f8", "#f8e8c0", "#d0f0e8", "#f8d8c0",
  "#c8d8f8", "#f8c8e8", "#d8f0d8", "#f0d8b8",
];

type SeasonInfo = { emoji: string; name: string; color: string };

export const SEASONS_NORTH: Record<number, SeasonInfo> = {
  0:  { emoji: "❄️", name: "Invierno",  color: "#dceeff" },
  1:  { emoji: "❄️", name: "Invierno",  color: "#dceeff" },
  2:  { emoji: "🌸", name: "Primavera", color: "#fde8f0" },
  3:  { emoji: "🌸", name: "Primavera", color: "#fde8f0" },
  4:  { emoji: "🌸", name: "Primavera", color: "#fde8f0" },
  5:  { emoji: "☀️", name: "Verano",    color: "#fff4cc" },
  6:  { emoji: "☀️", name: "Verano",    color: "#fff4cc" },
  7:  { emoji: "☀️", name: "Verano",    color: "#fff4cc" },
  8:  { emoji: "🍂", name: "Otoño",     color: "#fde8d0" },
  9:  { emoji: "🍂", name: "Otoño",     color: "#fde8d0" },
  10: { emoji: "🍂", name: "Otoño",     color: "#fde8d0" },
  11: { emoji: "❄️", name: "Invierno",  color: "#dceeff" },
};

export const SEASONS_SOUTH: Record<number, SeasonInfo> = {
  0:  { emoji: "☀️", name: "Verano",    color: "#fff4cc" },
  1:  { emoji: "☀️", name: "Verano",    color: "#fff4cc" },
  2:  { emoji: "🍂", name: "Otoño",     color: "#fde8d0" },
  3:  { emoji: "🍂", name: "Otoño",     color: "#fde8d0" },
  4:  { emoji: "🍂", name: "Otoño",     color: "#fde8d0" },
  5:  { emoji: "❄️", name: "Invierno",  color: "#dceeff" },
  6:  { emoji: "❄️", name: "Invierno",  color: "#dceeff" },
  7:  { emoji: "❄️", name: "Invierno",  color: "#dceeff" },
  8:  { emoji: "🌸", name: "Primavera", color: "#fde8f0" },
  9:  { emoji: "🌸", name: "Primavera", color: "#fde8f0" },
  10: { emoji: "🌸", name: "Primavera", color: "#fde8f0" },
  11: { emoji: "☀️", name: "Verano",    color: "#fff4cc" },
};

export const STICKER_SECTIONS = [
  {
    label: "Actividades y momentos",
    stickers: ["✈️", "🏖️", "🏕️", "🎂", "⚽", "🎨", "🍳", "🎵", "💃", "🎭", "📚", "🏊"],
  },
  {
    label: "Fechas especiales",
    stickers: ["🎄", "🥚", "💝", "👩", "👨", "🎃", "🎆", "🏫"],
  },
  {
    label: "Emociones y logros",
    stickers: ["⭐", "❤️", "😊", "🌟", "🌈", "🏆", "😴", "🌿"],
  },
];

export const DEFAULT_CONFIG: CalendarConfig = {
  character: "🦄",
  theme: "mint",
  bwMode: false,
  weekInterval: "free",
  hemisphere: "north",
  showWeekDates: true,
};
