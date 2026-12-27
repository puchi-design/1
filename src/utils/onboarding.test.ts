import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMorPayout,
  generateOnboardingToken,
  maskToken,
  normalizeStoreUrl,
  validateLoginForm,
  validateOnboardingForm,
} from './onboarding';

test('normalizeStoreUrl prepends https when protocol is omitted', () => {
  assert.equal(normalizeStoreUrl('novastudio.io'), 'https://novastudio.io');
  assert.equal(normalizeStoreUrl('  https://meridian.dev/shop  '), 'https://meridian.dev/shop');
  assert.equal(normalizeStoreUrl('http://example.com'), 'http://example.com');
  assert.equal(normalizeStoreUrl('   '), '');
});

test('validateOnboardingForm flags empty fields and invalid inputs', () => {
  const emptyErrors = validateOnboardingForm({ storeName: '', email: '', storeUrl: '' }, 'en');
  assert.ok(emptyErrors.storeName);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.storeUrl);

  const invalidErrors = validateOnboardingForm(
    { storeName: 'A', email: 'not-an-email', storeUrl: 'javascript:alert(1)' },
    'zh',
  );
  assert.ok(invalidErrors.storeName);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.storeUrl);

  const validErrors = validateOnboardingForm(
    { storeName: 'Nova Studio', email: 'hello@novastudio.io', storeUrl: 'novastudio.io' },
    'zh',
  );
  assert.deepEqual(validErrors, {});
});

test('validateLoginForm validates email and password length', () => {
  const errors = validateLoginForm({ email: 'bad', password: '123' }, 'en');
  assert.ok(errors.email);
  assert.ok(errors.password);

  assert.deepEqual(validateLoginForm({ email: 'ops@acme.io', password: 'strongpassword' }, 'en'), {});
});

test('generateOnboardingToken is deterministic and maskToken hides middle section', () => {
  const first = generateOnboardingToken('Nova Studio', 'hello@novastudio.io');
  const second = generateOnboardingToken('  nova studio ', 'HELLO@NOVASTUDIO.IO');
  const other = generateOnboardingToken('Other Store', 'hello@other.io');

  assert.equal(first, second);
  assert.notEqual(first, other);
  assert.match(first, /^mrd_live_otk_[a-z0-9]{24}$/);

  const masked = maskToken(first);
  assert.ok(masked.startsWith('mrd_live_otk_'));
  assert.ok(masked.includes('•'));
  assert.ok(masked.endsWith(first.slice(-5)));
});

test('calculateMorPayout applies 5% + $0.50 standard MoR rate', () => {
  assert.deepEqual(calculateMorPayout(100), {
    gross: 100,
    fee: 5.5,
    net: 94.5,
    effectiveRate: 5.5,
  });

  assert.deepEqual(calculateMorPayout(200), {
    gross: 200,
    fee: 10.5,
    net: 189.5,
    effectiveRate: 5.25,
  });

  assert.deepEqual(calculateMorPayout(0), {
    gross: 0,
    fee: 0,
    net: 0,
    effectiveRate: 0,
  });
});
