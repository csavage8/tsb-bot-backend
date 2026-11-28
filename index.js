const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const { requireAdmin } = require('./adminAuth');

const app = express();
app.use(cors());
app.use(express.json());

const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;

app.get('/api/auth/config', (req, res) => {
  res.json({ clientId: CLIENT_ID });
});

app.post('/api/auth/discord', async (req, res) => {
  const { code, redirectUri } = req.body;
  if (!code) return res.status(400).json({ error: 'No code provided' });

  try {
    const params = new URLSearchParams({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      grant_type: 'authorization_code',
      code: code,
      redirect_uri: redirectUri,
    });

    const tokenRes = await fetch('https://discord.com/api/oauth2/token', {
      method: 'POST',
      body: params,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    const tokenData = await tokenRes.json();
    if (!tokenRes.ok) throw new Error(tokenData.error_description || 'Failed to exchange token');

    const userRes = await fetch('https://discord.com/api/users/@me', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const userData = await userRes.json();
    if (!userRes.ok) throw new Error('Failed to fetch user profile');

    res.json({
      token: tokenData.access_token,
      user: {
        id: userData.id,
        username: userData.username,
        globalName: userData.global_name || userData.username,
        avatar: userData.avatar ? `https://cdn.discordapp.com/avatars/${userData.id}/${userData.avatar}.png` : null,
      }
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/admin/orders', requireAdmin, (req, res) => {
  res.json({ success: true, message: `Welcome admin ${req.adminUser.username}!` });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`TSB Bot Backend running on port ${PORT}`));
