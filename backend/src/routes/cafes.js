import { Router } from 'express';
import { supabase, requireSupabase } from '../config/supabase.js';
import { adminAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    if (!requireSupabase(res)) return;

    const { search, location, rating, budget, category } = req.query;

    let query = supabase.from('cafes').select('*').order('rating', { ascending: false });

    if (search) {
      query = query.ilike('name', `%${search}%`);
    }
    if (location && location !== 'all') {
      query = query.eq('location', location);
    }
    if (rating) {
      query = query.gte('rating', parseFloat(rating));
    }
    if (budget) {
      query = query.lte('avg_budget', parseInt(budget, 10));
    }
    if (category && category !== 'all') {
      query = query.contains('category', [category]);
    }

    const { data, error } = await query;
    if (error) throw error;

    res.json(data || []);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    if (!requireSupabase(res)) return;

    const { id } = req.params;

    const [cafeRes, dessertsRes, reviewsRes, menusRes, galleryRes] = await Promise.all([
      supabase.from('cafes').select('*').eq('id', id).single(),
      supabase.from('desserts').select('*').eq('cafe_id', id),
      supabase.from('reviews').select('*').eq('cafe_id', id).order('visit_date', { ascending: false }),
      supabase.from('menus').select('*').eq('cafe_id', id),
      supabase.from('cafe_gallery').select('*').eq('cafe_id', id),
    ]);

    if (cafeRes.error) {
      if (cafeRes.error.code === 'PGRST116') {
        return res.status(404).json({ error: 'Cafe tidak ditemukan' });
      }
      throw cafeRes.error;
    }

    res.json({
      ...cafeRes.data,
      desserts: dessertsRes.data || [],
      reviews: reviewsRes.data || [],
      menus: menusRes.data || [],
      gallery: galleryRes.data || [],
    });
  } catch (err) {
    next(err);
  }
});

router.post('/', adminAuth, async (req, res, next) => {
  try {
    if (!requireSupabase(res)) return;
    const { data, error } = await supabase.from('cafes').insert(req.body).select().single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', adminAuth, async (req, res, next) => {
  try {
    if (!requireSupabase(res)) return;
    const { id } = req.params;
    const { data, error } = await supabase.from('cafes').update(req.body).eq('id', id).select().single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', adminAuth, async (req, res, next) => {
  try {
    if (!requireSupabase(res)) return;
    const { id } = req.params;
    const { error } = await supabase.from('cafes').delete().eq('id', id);
    if (error) throw error;
    res.json({ message: 'Cafe deleted successfully' });
  } catch (err) {
    next(err);
  }
});

export default router;
