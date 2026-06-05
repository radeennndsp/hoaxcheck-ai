import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const DUMMY_TRENDING = [
  {
    id: 'dummy1',
    category: 'Kesehatan',
    verdict: 'HOAKS',
    contentSnippet: 'Bawang putih sembuhkan virus corona dalam 24 jam dengan cara direbus.',
    confidence: 95,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    imageUrl: '/images/dummy1.jpg'
  },
  {
    id: 'dummy2',
    category: 'Politik',
    verdict: 'PERLU VERIFIKASI',
    contentSnippet: 'Video pidato presiden yang dipotong terkait kebijakan pajak baru 2026.',
    confidence: 60,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    imageUrl: '/images/dummy2.jpg'
  },
  {
    id: 'dummy3',
    category: 'Agama',
    verdict: 'FAKTA',
    contentSnippet: 'Jadwal puasa Ayyamul Bidh bulan ini jatuh pada tanggal 13, 14, 15 Hijriah.',
    confidence: 98,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12),
    imageUrl: '/images/dummy3.jpg'
  },
  {
    id: 'dummy4',
    category: 'Teknologi',
    verdict: 'HOAKS',
    contentSnippet: 'WhatsApp akan berbayar mulai besok, teruskan pesan ini ke 10 orang agar gratis.',
    confidence: 99,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    imageUrl: '/images/dummy4.jpg'
  },
  {
    id: 'dummy5',
    category: 'Bencana',
    verdict: 'HOAKS',
    contentSnippet: 'Akan terjadi gempa megathrust 9 SR nanti malam di pulau Jawa.',
    confidence: 90,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
    imageUrl: '/images/dummy5.jpg'
  },
  {
    id: 'dummy6',
    category: 'Lainnya',
    verdict: 'FAKTA',
    contentSnippet: 'Pemerintah buka pendaftaran beasiswa LPDP gelombang 2 tahun ini.',
    confidence: 100,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72),
    imageUrl: '/images/dummy6.jpg'
  },
  {
    id: 'dummy7',
    category: 'Teknologi',
    verdict: 'FAKTA',
    contentSnippet: 'Apple merilis fitur AI terbaru bernama Apple Intelligence di iOS 18.',
    confidence: 100,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 80),
    imageUrl: '/images/dummy7.jpg'
  },
  {
    id: 'dummy8',
    category: 'Kesehatan',
    verdict: 'HOAKS',
    contentSnippet: 'Vaksinasi booster ketiga menyebabkan kemandulan pada pria secara permanen.',
    confidence: 98,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 96),
    imageUrl: '/images/dummy8.jpg'
  }
];
