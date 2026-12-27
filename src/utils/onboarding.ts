import { COPY, type Locale } from '../data/i18n';

export interface OnboardingValues {
  storeName: string;
  email: string;
  storeUrl: string;
}

export interface OnboardingErrors {
  storeName?: string;
  email?: string;
  storeUrl?: string;
}

export interface LoginValues {
  email: string;
  password: string;
}

export interface LoginErrors {
  email?: string;
  password?: string;
}

export interface MorPayoutBreakdown {
  gross: number;
  fee: number;
  net: number;
  effectiveRate: number;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeStoreUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed) || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function isValidHttpUrl(raw: string): boolean {
  const normalized = normalizeStoreUrl(raw);
  if (!normalized) return false;
  try {
    const parsed = new URL(normalized);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false;
    }
    const host = parsed.hostname;
    if (!host || !host.includes('.') || host.startsWith('.') || host.endsWith('.')) {
      return false;
    }
    const tld = host.split('.').pop() ?? '';
    return tld.length >= 2 && /^[a-zA-Z0-9-]+$/.test(tld);
  } catch {
    return false;
  }
}

export function validateOnboardingForm(values: OnboardingValues, locale: Locale): OnboardingErrors {
  const messages = COPY[locale].errors;
  const errors: OnboardingErrors = {};

  const name = values.storeName.trim();
  if (!name) {
    errors.storeName = messages.storeNameRequired;
  } else if (name.length < 2) {
    errors.storeName = messages.storeNameTooShort;
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = messages.emailRequired;
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = messages.emailInvalid;
  }

  const url = values.storeUrl.trim();
  if (!url) {
    errors.storeUrl = messages.urlRequired;
  } else if (!isValidHttpUrl(url)) {
    errors.storeUrl = messages.urlInvalid;
  }

  return errors;
}

export function validateLoginForm(values: LoginValues, locale: Locale): LoginErrors {
  const messages = COPY[locale].errors;
  const errors: LoginErrors = {};

  const email = values.email.trim();
  if (!email) {
    errors.email = messages.emailRequired;
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = messages.emailInvalid;
  }

  if (!values.password) {
    errors.password = messages.passwordRequired;
  } else if (values.password.length < 8) {
    errors.password = messages.passwordTooShort;
  }

  return errors;
}

const TOKEN_ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';

function fnv1aHash(input: string, seed: number): number {
  let hash = seed >>> 0;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash >>> 0;
}

export function generateOnboardingToken(storeName: string, email: string): string {
  const payload = `${storeName.trim().toLowerCase()}|${email.trim().toLowerCase()}`;
  const seeds = [2166136261, 2654435761, 374761393, 668265263];
  let body = '';
  for (let s = 0; s < seeds.length; s += 1) {
    let chunk = fnv1aHash(payload, seeds[s]);
    for (let i = 0; i < 6; i += 1) {
      body += TOKEN_ALPHABET[chunk % TOKEN_ALPHABET.length];
      chunk = Math.floor(chunk / TOKEN_ALPHABET.length);
    }
  }
  return `mrd_live_otk_${body}`;
}

export function maskToken(token: string): string {
  if (token.length <= 18) return token;
  const prefix = token.slice(0, 13);
  const suffix = token.slice(-5);
  return `${prefix}••••••••••••${suffix}`;
}

const MOR_PERCENT_RATE = 0.05;
const MOR_FIXED_FEE_USD = 0.5;

function roundCents(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateMorPayout(grossAmountUsd: number): MorPayoutBreakdown {
  if (!Number.isFinite(grossAmountUsd) || grossAmountUsd <= 0) {
    return { gross: 0, fee: 0, net: 0, effectiveRate: 0 };
  }
  const gross = roundCents(Math.min(grossAmountUsd, 1_000_000));
  const fee = roundCents(gross * MOR_PERCENT_RATE + MOR_FIXED_FEE_USD);
  const net = roundCents(Math.max(0, gross - fee));
  const effectiveRate = roundCents((fee / gross) * 100);
  return { gross, fee, net, effectiveRate };
}
