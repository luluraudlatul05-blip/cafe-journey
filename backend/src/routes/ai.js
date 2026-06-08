import { Router } from 'express';
import OpenAI from 'openai';
import { supabase, requireSupabase } from '../config/supabase.js';

const router = Router();

const SYSTEM_PROMPT = `Anda adalah asisten rekomendasi cafe di Yogyakarta. Gunakan hanya data yang tersedia pada database. Pertimbangkan budget, jenis dessert, lokasi, rating, dan tujuan kunjungan pengguna. Berikan maksimal 3 rekomendasi terbaik beserta alasan yang jelas dan mudah dipahami.

Format respons Anda HARUS berupa JSON valid dengan struktur berikut:
{
  "recommendations": [
    {
      "cafe_name": "Nama Cafe",
      "cafe_id": "uuid-cafe",
      "rating": 4.5,
      "estimated_cost": 50000,
      "reason": "Alasan rekomendasi yang jelas dan mudah dipahami"
    }
  ],
  "summary": "Ringkasan singkat rekomendasi"
}

Jangan tambahkan teks di luar JSON.`;

router.post('/recommend', async (req, res, next) => {
  try {
    if (!requireSupabase(res)) return;

    const { budget, location, dessertType, purpose, customQuery } = req.body;

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: 'OpenAI API key belum dikonfigurasi. Tambahkan OPENAI_API_KEY di environment variables.',
      });
    }

    const builtQuery = [
      budget && `Budget maksimal Rp${Number(budget).toLocaleString('id-ID')}`,
      location && `Lokasi: ${location}`,
      dessertType && `Jenis dessert: ${dessertType}`,
      purpose && `Tujuan kunjungan: ${purpose}`,
    ].filter(Boolean).join('. ');

    const userQuery = (customQuery && customQuery.trim()) || builtQuery;

    if (!userQuery) {
      return res.status(400).json({
        error: 'Isi minimal satu field (budget, lokasi, dessert, tujuan) atau tulis permintaan di kolom custom.',
      });
    }

    const [cafesRes, dessertsRes] = await Promise.all([
      supabase.from('cafes').select('*'),
      supabase.from('desserts').select('*, cafes(name, location, rating, avg_budget, category)'),
    ]);

    if (cafesRes.error) throw cafesRes.error;
    if (dessertsRes.error) throw dessertsRes.error;

    const cafeData = cafesRes.data || [];
    const dessertData = dessertsRes.data || [];

    if (cafeData.length === 0) {
      return res.status(404).json({
        error: 'Tidak ada data cafe di database. Jalankan supabase/seed.sql terlebih dahulu.',
      });
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    let completion;
    try {
      completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          {
            role: 'user',
            content: `Data cafe:\n${JSON.stringify(cafeData, null, 2)}\n\nData dessert:\n${JSON.stringify(dessertData, null, 2)}\n\nPermintaan pengguna: ${userQuery}`,
          },
        ],
        temperature: 0.7,
        response_format: { type: 'json_object' },
      });
    } catch (openaiErr) {
      const message = openaiErr?.status === 401
        ? 'OpenAI API key tidak valid. Periksa OPENAI_API_KEY.'
        : openaiErr?.status === 429
          ? 'OpenAI rate limit tercapai. Coba lagi beberapa saat.'
          : openaiErr?.message || 'Gagal menghubungi OpenAI API.';
      return res.status(openaiErr?.status || 502).json({ error: message });
    }

    const content = completion.choices?.[0]?.message?.content;
    if (!content) {
      return res.status(502).json({ error: 'OpenAI tidak mengembalikan respons. Coba lagi.' });
    }

    let aiResponse;
    try {
      aiResponse = JSON.parse(content);
    } catch {
      return res.status(502).json({ error: 'Respons AI tidak valid. Silakan coba lagi.' });
    }

    if (!aiResponse.recommendations || !Array.isArray(aiResponse.recommendations)) {
      return res.status(502).json({ error: 'Format rekomendasi AI tidak sesuai. Silakan coba lagi.' });
    }

    res.json(aiResponse);
  } catch (err) {
    next(err);
  }
});

export default router;
