export const FIO_HISTORY_LOOKBACK_DAYS = 89;

export class FioHistoryWindowExpired extends Error {
  readonly code = 'recovery_window_requires_bank_unlock';

  constructor() {
    super('recovery_window_requires_bank_unlock');
  }
}

export function fioHistoryDateDaysAgo(days: number, now = new Date()): string {
  const date = new Date(now);
  date.setUTCDate(date.getUTCDate() - days);
  return date.toISOString().slice(0, 10);
}

export function fioHistoryStart(now = new Date()): string {
  return fioHistoryDateDaysAgo(FIO_HISTORY_LOOKBACK_DAYS, now);
}

export function isFioCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function requireFioHistoryWindow(from: string, to: string, now = new Date()): void {
  if (!isFioCalendarDate(from) || !isFioCalendarDate(to)) throw new Error('invalid_statement_window');
  if (from > to || to > fioHistoryDateDaysAgo(0, now)) throw new Error('unbounded_statement_window');
  if (from < fioHistoryStart(now)) throw new FioHistoryWindowExpired();
}
