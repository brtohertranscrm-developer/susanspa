import assert from 'node:assert/strict';
import test from 'node:test';
import { inquiryWhatsAppUrl } from '../src/lib/inquiry-whatsapp';

test('builds an encoded WhatsApp message with inquiry details', () => {
  const url = new URL(inquiryWhatsAppUrl('+62 812-3456', {
    type: 'room', fullName: 'Dewi & Andi', email: 'dewi@example.com', phone: '0812345678',
    checkIn: '2026-12-01', checkOut: '2026-12-02', guests: 2, notes: 'Kamar tenang', source: 'website',
  }));
  assert.equal(url.origin + url.pathname, 'https://wa.me/628123456');
  assert.match(url.searchParams.get('text') ?? '', /Nama: Dewi & Andi/);
  assert.match(url.searchParams.get('text') ?? '', /Check-in: 2026-12-01/);
  assert.match(url.searchParams.get('text') ?? '', /Jumlah tamu: 2/);
});

test('rejects an empty WhatsApp number', () => {
  assert.throws(() => inquiryWhatsAppUrl('', {
    type: 'general', fullName: 'Dewi', email: 'dewi@example.com', phone: '0812345678', source: 'website',
  }), /Nomor WhatsApp/);
});

test('rejects invalid dates and contact details instead of opening WhatsApp', () => {
  const inquiry = {
    type: 'room' as const, fullName: 'Dewi', email: 'dewi@example.com', phone: '0812345678',
    checkIn: '2026-12-03', checkOut: '2026-12-02', source: 'website',
  };
  assert.throws(() => inquiryWhatsAppUrl('628123456', inquiry), /Periksa kembali/);
  assert.throws(() => inquiryWhatsAppUrl('628123456', { ...inquiry, email: 'invalid' }), /Periksa kembali/);
});
