import express from 'express';
import { google } from 'googleapis';
import { createOAuthClient } from '../utils/youtubeClient.js';

const router = express.Router();

router.get('/login', (req, res) => {
  const oauth2Client = createOAuthClient();
  const scopes = [
    'https://www.googleapis.com/auth/youtube',
    'https://www.googleapis.com/auth/youtube.force-ssl'
  ];
  const url = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: scopes,
    prompt: 'consent'
  });
  res.redirect(url);
});

router.get('/oauth2callback', async (req, res) => {
  try {
    const oauth2Client = createOAuthClient();
    const { code } = req.query;
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);

    // store tokens in session
    req.session.tokens = tokens;

    // redirect back to frontend
    res.redirect(process.env.FRONTEND_URL + '/?authed=1');
  } catch (err) {
    console.error('OAuth callback error', err);
    res.status(500).send('Auth error');
  }
});

// Endpoint to get auth status and tokens (dev)
router.get('/tokens', (req, res) => {
  res.json({ tokens: req.session.tokens || null });
});

export default router;
