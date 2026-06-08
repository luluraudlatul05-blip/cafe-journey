import { Router } from 'express';
import { supabase, requireSupabase } from '../config/supabase.js';
import { adminAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    if (!requireSupabase(res)) return;

    const { category } = req.query;

    let query = supabase
      .from('desserts')
      .select('*, cafes(name, location)')
      .order('rating', { ascending: false });

    if (category && category !== 'all') {
      query = query.eq('category', category);
    }

    const { data, error } = await query;
    if (error) throw error;

    res.json(data || []);
  } catch (err) {
    next(err);
  }
});

router.post('/', adminAuth, async (req, res, next) => {
  try {
    if (!requireSupabase(res)) return;
    const { data, error } = await supabase.from('desserts').insert(req.body).select().single();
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
    const { data, error } = await supabase.from('desserts').update(req.body).eq('id', id).select().single();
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
    const { error } = await supabase.from('desserts').delete().eq('id', id);
    if (error) throw error;
    res.json({ message: 'Dessert deleted successfully' });
  } catch (err) {
    next(err);
  }
});

export default router;
