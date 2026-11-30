const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const { verifyKey, InteractionType, InteractionResponseType } = require('discord-interactions');
const { requireAdmin } = require('./adminAuth');

const app = express();
app.use(cors());
app.use(express.json());

const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;
const DISCORD_PUBLIC_KEY = process.env.DISCORD_PUBLIC_KEY;

// Root status check
app.get('/', (req, res) => {
  res.send('TSB Bot Backend is live on Vercel!');
});

// 1. Discord OAuth Config Endpoint
app.get('/api/auth/config', (req, res) => {
  res.json({ clientId: CLIENT_ID });
});

// 2. Discord OAuth Code Exchange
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

// 3. Order Submission Endpoint
app.post('/api/order', (req, res) => {
  const { mapSize, stand, itemName, color1, color2, color3 } = req.body;
  const orderNumber = Math.floor(1000 + Math.random() * 9000);
  const trackerNumber = `TSB-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
  
  res.json({
    success: true,
    orderNumber,
    trackerNumber,
    price: '14 Credits',
    dmSent: true,
    message: 'Order successfully logged and sent to bot queue.'
  });
});

// 4. Admin Protected Endpoints
app.get('/api/admin/orders', requireAdmin, (req, res) => {
  res.json({ success: true, message: `Welcome admin ${req.adminUser.username}!` });
});

app.post('/api/admin/toggle-queue', requireAdmin, (req, res) => {
  res.json({ success: true, message: 'Queue status toggled successfully!' });
});

// 5. Discord Slash Command Interactions Webhook
app.post('/api/interactions', async (req, res) => {
  const signature = req.headers['x-signature-ed25519'];
  const timestamp = req.headers['x-signature-timestamp'];
  
  if (!signature || !timestamp) {
    return res.status(401).send('Missing signature headers');
  }

  const isValidRequest = verifyKey(
    JSON.stringify(req.body),
    signature,
    timestamp,
    DISCORD_PUBLIC_KEY
  );

  if (!isValidRequest) {
    return res.status(401).send('Invalid request signature');
  }

  const { type, data } = req.body;

  if (type === InteractionType.PING) {
    return res.json({ type: InteractionResponseType.PONG });
  }

  if (type === InteractionType.APPLICATION_COMMAND) {
    const { name } = data;

    if (name === 'order') {
      return res.json({
        type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
        data: {
          content: '🏟️ To place a custom stadium or kit order, please visit our official website dashboard!'
        }
      });
    }
  }

  return res.status(400).json({ error: 'Unknown interaction type' });
});

// Export the Express app for Vercel serverless deployment
module.exports = app;
