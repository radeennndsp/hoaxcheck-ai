import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import admin from 'firebase-admin';
import { readFileSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Firebase Admin
const firebaseConfig = JSON.parse(readFileSync('./firebase-applet-config.json', 'utf-8'));
admin.initializeApp({
  projectId: firebaseConfig.projectId,
});
const db = admin.firestore();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Request Logging Middleware (Indikator ms untuk setiap request)
  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      const ms = Date.now() - start;
      console.log(`[${req.method}] ${req.originalUrl} - Status: ${res.statusCode} [${ms} ms]`);
    });
    next();
  });

  app.use(express.json({ limit: '10mb' }));

  // Gemini Setup
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

  const SYSTEM_PROMPT = `
Kamu adalah sistem deteksi hoaks profesional untuk masyarakat Indonesia.
Tugasmu menganalisis konten yang diberikan dan menentukan apakah itu
HOAKS, FAKTA, atau PERLU VERIFIKASI.
Selalu gunakan Google Search untuk mencari fakta terkini sebelum memberi verdict.

Berikan response HANYA dalam format JSON berikut (tidak ada teks lain):
{
  "verdict": "HOAKS" | "FAKTA" | "PERLU VERIFIKASI",
  "confidence": <angka integer 0-100>,
  "category": "Kesehatan"|"Politik"|"Agama"|"Teknologi"|"Bencana"|"Lainnya",
  "summary": "<penjelasan 2-3 kalimat dalam Bahasa Indonesia>",
  "reasoning": "<penjelasan detail dan bukti-bukti verdict>",
  "sources": [{"title": "<judul>", "url": "<url>"}],
  "edukasiMini": "<satu tips mengenali hoaks serupa>",
  "teksBalasan": "<teks sopan siap dikirim ke grup WhatsApp>"
}
Gunakan Bahasa Indonesia yang ramah. Fokus pada fakta dan sumber terpercaya.
`;

  // API Routes
  app.post('/api/check', async (req, res) => {
    const { type, content, imageBase64, userId } = req.body;

    try {
      let prompt = SYSTEM_PROMPT;
      let parts: any[] = [];

      if (type === 'image' && imageBase64) {
        parts = [
          { inlineData: { mimeType: 'image/jpeg', data: imageBase64.split(',')[1] || imageBase64 } },
          { text: prompt + '\nAnalisis gambar/screenshot ini.' }
        ];
      } else if (type === 'url') {
        parts = [{ text: prompt + `\nAnalisis artikel dari URL: ${content}` }];
      } else {
        parts = [{ text: prompt + `\nAnalisis teks berikut:\n${content}` }];
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: [{ role: 'user', parts }],
        config: {
          responseMimeType: 'application/json',
          tools: [{ googleSearch: {} } as any],
        }
      });

      const resultText = response.text || '{}';
      const result = JSON.parse(resultText);

      // Save to Firestore
      const docRef = await db.collection('checks').add({
        userId: userId || null,
        contentSnippet: content ? content.substring(0, 200) : 'image_upload',
        type,
        verdict: result.verdict,
        confidence: result.confidence,
        category: result.category || 'Lainnya',
        timestamp: admin.firestore.FieldValue.serverTimestamp(),
        summary: result.summary
      });

      result.checkId = docRef.id;
      res.json(result);
    } catch (error: any) {
      console.error('Check Error:', error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get('/api/trending', async (req, res) => {
    try {
      const snapshot = await db.collection('checks')
        .orderBy('timestamp', 'desc')
        .limit(20)
        .get();
      
      let checks: any[] = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      // Jika database kosong, berikan data dummy lengkap dengan foto untuk semua kategori
      if (checks.length === 0) {
        checks = [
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
      }

      res.json(checks);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get('/api/history/:userId', async (req, res) => {
    try {
      const snapshot = await db.collection('checks')
        .where('userId', '==', req.params.userId)
        .orderBy('timestamp', 'desc')
        .limit(50)
        .get();
      
      const checks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      res.json(checks);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get('/health', (req, res) => res.json({ status: 'ok' }));

  const startTime = Date.now();

  // Vite Middleware
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`➜  Vite server ready in ${Date.now() - startTime} ms`);
  });
}

startServer();
