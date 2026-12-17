import { describe, expect, it } from 'vitest';
import { analyzeClaim } from './analyzer';

describe('analyzeClaim', () => {
  it('flags urgency hoax patterns as munqathi', () => {
    const res = analyzeClaim('Sebarkan sebelum dihapus! Klik bit.ly/bansos-gratis sekarang!');
    expect(res.status).toBe('munqathi');
    expect(res.confidence).toBeGreaterThanOrEqual(84);
  });

  it('recognizes official .go.id domains without urgency as muttashil', () => {
    const res = analyzeClaim('Informasi resmi penyaluran bantuan tersedia di https://kemensos.go.id');
    expect(res.status).toBe('muttashil');
    expect(res.chain[0].grade).toBe('tsiqah');
  });

  it('marks ambiguous claims without sources as syubhat', () => {
    const res = analyzeClaim('Katanya besok ada pemadaman listrik di kecamatan sebelah.');
    expect(res.status).toBe('syubhat');
  });
});
