import { inquirySubmissionSchema, type InquirySubmission } from '@susan/contracts';

const serviceNames: Record<InquirySubmission['type'], string> = {
  room: 'Kamar',
  spa: 'Spa',
  wedding: 'Wedding',
  event: 'Acara',
  general: 'Informasi umum',
};

export function inquiryWhatsAppUrl(phone: string, inquiry: InquirySubmission): string {
  const number = phone.replace(/\D/g, '');
  if (!number) throw new Error('Nomor WhatsApp belum tersedia.');

  const parsed = inquirySubmissionSchema.safeParse(inquiry);
  if (!parsed.success) {
    throw new Error('Periksa kembali nama, email, nomor telepon, dan detail reservasi Anda.');
  }
  inquiry = parsed.data;

  const details: [string, string | number | undefined][] = [
    ['Layanan', serviceNames[inquiry.type]],
    ['Nama', inquiry.fullName],
    ['Email', inquiry.email],
    ['Telepon', inquiry.phone],
    ['Check-in', inquiry.checkIn],
    ['Check-out', inquiry.checkOut],
    ['Kamar', inquiry.roomSlug],
    ['Tanggal', inquiry.targetDate],
    ['Jumlah tamu', inquiry.guests],
    ['Pilihan venue', inquiry.venuePreference],
    ['Pilihan perawatan', inquiry.treatmentPreference],
    ['Catatan', inquiry.notes],
  ];
  const message = ['Halo Susan Spa & Resort, saya ingin menanyakan:', ...details
    .filter(([, value]) => value !== undefined && value !== '')
    .map(([label, value]) => `${label}: ${value}`)].join('\n');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
