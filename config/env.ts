import { existsSync } from 'node:fs';

if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

function readBoolean(name: string, fallback: boolean): boolean {
  const value = process.env[name];
  return value === undefined ? fallback : value.toLowerCase() === 'true';
}

function readNumber(name: string, fallback: number): number {
  const value = process.env[name];
  if (value === undefined || value === '') return fallback;
  const parsed = Number(value);
  if (Number.isNaN(parsed)) {
    throw new Error(`La variable ${name} debe ser un número y es "${value}"`);
  }
  return parsed;
}

export const env = {
  headless: readBoolean('HEADLESS', true),
  timeoutMs: readNumber('TIMEOUT_MS', 10_000),
  workers: readNumber('WORKERS', 2),
  slowMoMs: readNumber('SLOW_MO_MS', 0),
} as const;
