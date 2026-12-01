import assert from 'node:assert/strict';
import { test } from 'node:test';
import { business, validateBusiness } from '../content/business.ts';
import { checklistItems, packages, validatePackages } from '../content/packages.ts';
import { repairs, validateRepairs } from '../content/repairs.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

test('business content has valid required fields', () => {
  assert.doesNotThrow(() => validateBusiness(business));
  assert.throws(() => validateBusiness({ ...business, email: 'not-an-email' }), /email/);
  assert.throws(() => validateBusiness({ ...business, leadTimeDays: 0 }), /leadTimeDays/);
  assert.throws(() => validateBusiness({ ...business, leadTimeDays: 3.5 }), /leadTimeDays/);
});

test('tune-up packages and checklist validate IDs, references, prices, turnaround and featured', () => {
  assert.doesNotThrow(() => validatePackages(packages, checklistItems));

  // Duplicate package ID names the package and field
  assert.throws(
    () => validatePackages([packages[0], packages[0]]),
    /packages\[safety-check\]\.id/,
  );

  // Unknown checklist reference names package and field
  assert.throws(
    () =>
      validatePackages(
        packages.map((p) => (p.id === 'shop-tune' ? { ...p, includes: [...p.includes, 'does-not-exist'] } : p)),
      ),
    /packages\[shop-tune\]\.includes/,
  );

  // Duplicate checklist reference inside a package
  assert.throws(
    () =>
      validatePackages(
        packages.map((p) => (p.id === 'safety-check' ? { ...p, includes: ['bolt-torque', 'bolt-torque'] } : p)),
      ),
    /packages\[safety-check\]\.includes/,
  );

  // Price validation: whole dollar, > 0, < 1000
  for (const badPrice of [0, -10, 49.5, 1000]) {
    assert.throws(
      () =>
        validatePackages(
          packages.map((p) => (p.id === 'full-overhaul' ? { ...p, priceUsd: badPrice } : p)),
        ),
      /packages\[full-overhaul\]\.priceUsd/,
    );
  }

  // Turnaround validation: 1-14 whole days
  for (const badDays of [0, 15, 2.5]) {
    assert.throws(
      () =>
        validatePackages(
          packages.map((p) => (p.id === 'ebike-service' ? { ...p, turnaroundDays: badDays } : p)),
        ),
      /packages\[ebike-service\]\.turnaroundDays/,
    );
  }

  // Exactly one featured package
  assert.throws(
    () => validatePackages(packages.map((p) => ({ ...p, featured: false }))),
    /packages\.featured/,
  );
  assert.throws(
    () => validatePackages(packages.map((p) => ({ ...p, featured: true }))),
    /packages\.featured/,
  );

  // Unavailable package is still valid
  assert.doesNotThrow(() =>
    validatePackages(packages.map((p) => (p.id === 'full-overhaul' ? { ...p, available: false } : p))),
  );
});

test('repair board items validate IDs, categories, prices and unavailable notes', () => {
  assert.doesNotThrow(() => validateRepairs(repairs));

  assert.throws(() => validateRepairs([repairs[0], repairs[0]]), /repairs\[flat-fix\]\.id/);

  assert.throws(
    () =>
      validateRepairs(
        repairs.map((r) => (r.id === 'wheel-true' ? { ...r, category: 'frames' as never } : r)),
      ),
    /repairs\[wheel-true\]\.category/,
  );

  for (const badPrice of [0, -5, 19.99, 1000]) {
    assert.throws(
      () =>
        validateRepairs(
          repairs.map((r) => (r.id === 'brake-bleed' ? { ...r, priceUsd: badPrice } : r)),
        ),
      /repairs\[brake-bleed\]\.priceUsd/,
    );
  }

  // Unavailable item requires a note
  assert.throws(
    () =>
      validateRepairs(
        repairs.map((r) => (r.id === 'fork-lower-service' ? { ...r, available: false, note: '' } : r)),
      ),
    /repairs\[fork-lower-service\]\.note/,
  );
});

test('structured data emits BicycleStore with OfferCatalog and escapes JSON-LD safely', () => {
  const data = businessStructuredData();
  assert.equal(data['@type'], 'BicycleStore');
  assert.equal(data.email, business.email);
  assert.equal(data.hasOfferCatalog.itemListElement.length, packages.length);

  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});
