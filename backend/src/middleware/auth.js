export function adminAuth(req, res, next) {
  const adminPassword = process.env.ADMIN_PASSWORD;
  const authHeader = req.headers.authorization;

  if (!adminPassword) {
    return res.status(500).json({ error: 'Admin password not configured on server' });
  }

  if (!authHeader || authHeader !== `Bearer ${adminPassword}`) {
    return res.status(401).json({ error: 'Unauthorized. Invalid admin credentials.' });
  }

  next();
}
