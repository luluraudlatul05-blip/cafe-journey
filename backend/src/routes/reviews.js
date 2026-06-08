import { Router } from 'express';
import { supabase, requireSupabase } from '../config/supabase.js';
import { adminAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    if (!requireSupabase(res)) return;

    const { data, error } = await supabase
      .from('reviews')
      .select('*, cafes(name)')
      .order('visit_date', { ascending: false });

    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    next(err);
  }
});

router.post('/', adminAuth, async (req, res, next) => {
  try {
    if (!requireSupabase(res)) return;
    const { data, error } = await supabase.from('reviews').insert(req.body).select().single();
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
    const { data, error } = await supabase.from('reviews').update(req.body).eq('id', id).select().single();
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
    const { error } = await supabase.from('reviews').delete().eq('id', id);
    if (error) throw error;
    res.json({ message: 'Review deleted successfully' });
  } catch (err) {
    next(err);
  }
});

export default router;
