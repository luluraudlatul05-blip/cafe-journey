export function errorHandler(err, req, res, next) {
  console.error('Error:', err?.message || err);

  // Supabase PostgREST errors
  if (err?.code) {
    const status = err.code === 'PGRST116' ? 404 : 400;
    return res.status(status).json({
      error: err.code === 'PGRST116'
        ? 'Data tidak ditemukan'
        : err.message || 'Database error',
    });
  }

  // OpenAI API errors
  if (err?.status) {
    const status = err.status >= 400 && err.status < 600 ? err.status : 502;
    return res.status(status).json({
      error: err.message || 'OpenAI API mengalami error. Coba lagi nanti.',
    });
  }

  // SyntaxError from JSON.parse (AI response)
  if (err instanceof SyntaxError) {
    return res.status(502).json({
      error: 'Respons AI tidak valid. Silakan coba lagi.',
    });
  }

  res.status(err?.status || err?.statusCode || 500).json({
    error: err?.message || 'Internal server error',
  });
}

export function notFound(req, res) {
  res.status(404).json({ error: 'Endpoint not found' });
}
