export type RlCode = 'USR' | 'SNT';

export interface RdcEntry {
  readonly id: string;
  readonly redeemedAt: string;
}

export type RdcMap = Record<string, RdcEntry>;

interface StSchema {
  readonly v: 1;
  readonly items: RdcMap;
}

const LS_KEY = 'xm_act_v1_st';
const SS_KEY = 'xm_act_v1_rl';

export function ldSt(): RdcMap {
  try {
    const raw = window.localStorage.getItem(LS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Partial<StSchema>;
    if (parsed.v !== 1 || typeof parsed.items !== 'object' || parsed.items === null) {
      return {};
    }
    const clean: RdcMap = {};
    for (const [k, val] of Object.entries(parsed.items)) {
      if (
        val &&
        typeof val === 'object' &&
        typeof val.id === 'string' &&
        typeof val.redeemedAt === 'string'
      ) {
        clean[k] = { id: val.id, redeemedAt: val.redeemedAt };
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function svSt(items: RdcMap): void {
  try {
    const payload: StSchema = { v: 1, items };
    window.localStorage.setItem(LS_KEY, JSON.stringify(payload));
  } catch {
    // Ignoriere Speicherfehler (z. B. Private Mode Quota)
  }
}

export function rdRl(): RlCode | null {
  try {
    const v = window.sessionStorage.getItem(SS_KEY);
    if (v === 'u9x') return 'USR';
    if (v === 's7q') return 'SNT';
    return null;
  } catch {
    return null;
  }
}

export function wrRl(rl: RlCode | null): void {
  try {
    if (rl === null) {
      window.sessionStorage.removeItem(SS_KEY);
      return;
    }
    window.sessionStorage.setItem(SS_KEY, rl === 'SNT' ? 's7q' : 'u9x');
  } catch {
    // Ignoriere SessionStorage-Fehler
  }
}

export function fmtTs(iso: string): string {
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return iso;
  return new Intl.DateTimeFormat('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(dt);
}
