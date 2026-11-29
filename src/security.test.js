import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

describe('report-only policy and business data', () => {
  it('allows the exact JSON-LD block and exposes services through offers', () => {
    const html = readFileSync('index.html', 'utf8');
    const block = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
    const data = JSON.parse(block);
    const hash = createHash('sha256').update(block).digest('base64');
    const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
    const policy = config.headers[0].headers.find(header => header.key === 'Content-Security-Policy-Report-Only').value;
    expect(policy).toContain(`'sha256-${hash}'`);
    expect(data.makesOffer.every(offer => offer['@type'] === 'Offer' && offer.itemOffered['@type'] === 'Service' && offer.itemOffered.serviceType)).toBe(true);
  });
});
