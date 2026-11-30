const express = require('express');
const { verifyKeyMiddleware, InteractionType, InteractionResponseType } = require('discord-interactions');

const app = express();

// Discord Interactions endpoint (handles verification pings and slash commands)
app.post('/api/interactions', verifyKeyMiddleware(process.env.DISCORD_PUBLIC_KEY), (req, res) => {
  const { type, data } = req.body;

  // 1. Handle Discord's cryptographic verification PING request
  if (type === InteractionType.PING) {
    return res.send({ type: InteractionResponseType.PONG });
  }

  // 2. Handle Slash Commands (e.g., /order)
  if (type === InteractionType.APPLICATION_COMMAND) {
    if (data.name === 'order') {
      return res.send({
        type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
        data: {
          content: 'Your stadium/kit order dashboard is live!',
        },
      });
    }
  }

  return res.status(400).json({ error: 'Unknown interaction type' });
});

// Simple root route so visiting your Vercel URL shows a live status message
app.get('/', (req, res) => {
  res.send('TSB Bot Backend is live on Vercel!');
});

// CRITICAL FOR VERCEL: Do NOT include app.listen() anywhere!
// Export the Express app so Vercel can run it serverlessly.
module.exports = app;