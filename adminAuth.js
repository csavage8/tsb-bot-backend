const fetch = require('node-fetch');

// Authorized Discord Admin User IDs
const ADMIN_IDS = ['1464674337931006046', '1239601788521549824'];

async function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const userRes = await fetch('https://discord.com/api/users/@me', {
      headers: { Authorization: `Bearer ${token}` },
    });
    const userData = await userRes.json();

    if (!userRes.ok) {
      return res.status(401).json({ error: 'Unauthorized: Invalid token' });
    }

    if (!ADMIN_IDS.includes(userData.id)) {
      return res.status(403).json({ error: 'Forbidden: You are not an authorized admin' });
    }

    req.adminUser = userData;
    next();
  } catch (err) {
    res.status(500).json({ error: 'Internal server error during authentication' });
  }
}

module.exports = { requireAdmin };
