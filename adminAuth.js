// adminAuth.js - TSB Discord Admin Authorization Script
const fetch = require('node-fetch');

// Authorized Admin Discord User IDs
const ALLOWED_ADMIN_IDS = [
  '1464674337931006046', // Your ID
  '1239601788521549824', // Your friend's ID
];

// Optional: Required Staff Role ID in your Discord Server (leave empty if using ID-only check)
const STAFF_ROLE_ID = ''; 

async function requireAdmin(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized: No token provided.' });
    }

    const token = authHeader.split(' ')[1];

    // Fetch the authenticated user's profile from Discord API
    const userRes = await fetch('https://discord.com/api/users/@me', {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!userRes.ok) {
      return res.status(401).json({ error: 'Unauthorized: Invalid or expired session.' });
    }

    const userData = await userRes.json();
    const userId = userData.id;

    // Check 1: Is the user in the allowed admin ID list?
    if (ALLOWED_ADMIN_IDS.includes(userId)) {
      req.adminUser = userData;
      return next();
    }

    // Check 2 (Optional): Check guild member roles if Guild ID is configured
    if (STAFF_ROLE_ID && process.env.GUILD_ID && process.env.DISCORD_TOKEN) {
      const memberRes = await fetch(
        `https://discord.com/api/guilds/${process.env.GUILD_ID}/members/${userId}`,
        {
          headers: { Authorization: `Bot ${process.env.DISCORD_TOKEN}` },
        }
      );

      if (memberRes.ok) {
        const memberData = await memberRes.json();
        if (memberData.roles && memberData.roles.includes(STAFF_ROLE_ID)) {
          req.adminUser = userData;
          return next();
        }
      }
    }

    // If neither check passes, deny access
    return res.status(403).json({ error: 'Forbidden: You do not have admin permissions.' });
  } catch (err) {
    console.error('Admin Auth Error:', err);
    return res.status(500).json({ error: 'Internal server error during admin verification.' });
  }
}

module.exports = { requireAdmin, ALLOWED_ADMIN_IDS };
