import { Router } from 'express';
import { supabase, requireSupabase } from '../config/supabase.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    if (!requireSupabase(res)) return;

    const [cafesRes, dessertsRes, menusRes] = await Promise.all([
      supabase.from('cafes').select('id, avg_budget'),
      supabase.from('desserts').select('id'),
      supabase.from('menus').select('price'),
    ]);

    if (cafesRes.error) throw cafesRes.error;
    if (dessertsRes.error) throw dessertsRes.error;
    if (menusRes.error) throw menusRes.error;

    const totalBudget = (menusRes.data || []).reduce((sum, m) => sum + (m.price || 0), 0);

    res.json({
      totalCafes: cafesRes.data?.length || 0,
      totalDesserts: dessertsRes.data?.length || 0,
      totalBudget,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
