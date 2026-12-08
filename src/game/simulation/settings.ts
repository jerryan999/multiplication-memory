/**
 * 练习参数（唯一事实来源）。
 * 每轮题数允许调整；答题时限由 timing.ts 统一管理。
 */

const STORAGE_KEY = "jiujiu-settings:v1";

export interface Settings {
  /** 每次练习的题数 */
  questionsPerRound: number;
}

export const DEFAULT_SETTINGS: Settings = {
  questionsPerRound: 20,
};

export const QUESTION_PRESETS = [10, 20, 30, 45];

export const MIN_QUESTIONS = 5;
export const MAX_QUESTIONS = 45;

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value)));
}

function sanitize(raw: Partial<Settings> | null | undefined): Settings {
  return {
    questionsPerRound: clamp(
      raw?.questionsPerRound ?? DEFAULT_SETTINGS.questionsPerRound,
      MIN_QUESTIONS,
      MAX_QUESTIONS,
    ),
  };
}

export function getSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return sanitize(JSON.parse(raw) as Partial<Settings>);
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function setSettings(patch: Partial<Settings>): Settings {
  const next = sanitize({ ...getSettings(), ...patch });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // 隐私模式下不可写时保持本次会话内生效
  }
  return next;
}

export function resetSettings(): Settings {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // 忽略
  }
  return { ...DEFAULT_SETTINGS };
}
