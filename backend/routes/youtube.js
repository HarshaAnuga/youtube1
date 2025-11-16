import express from 'express';
import { google } from 'googleapis';
import { createOAuthClient } from '../utils/youtubeClient.js';

const router = express.Router();

function getYoutubeClientFromSession(req) {
  const oauth2Client = createOAuthClient();
  if (!req.session.tokens) throw new Error('Not authenticated');
  oauth2Client.setCredentials(req.session.tokens);
  return google.youtube({ version: 'v3', auth: oauth2Client });
}

// Get video details
router.get('/video/:id', async (req, res) => {
  try {
    const youtube = getYoutubeClientFromSession(req);
    const response = await youtube.videos.list({ part: 'snippet,statistics', id: req.params.id });
    res.json(response.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Get comments
router.get('/video/:id/comments', async (req, res) => {
  try {
    const youtube = getYoutubeClientFromSession(req);
    const response = await youtube.commentThreads.list({ part: 'snippet,replies', videoId: req.params.id, maxResults: 50 });
    res.json(response.data.items || []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Post a top-level comment
router.post('/comment', async (req, res) => {
  try {
    const { videoId, text } = req.body;
    const youtube = getYoutubeClientFromSession(req);
    const response = await youtube.commentThreads.insert({
      part: 'snippet',
      requestBody: {
        snippet: {
          videoId,
          topLevelComment: { snippet: { textOriginal: text } }
        }
      }
    });
    res.json(response.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Reply to a comment
router.post('/comment/reply', async (req, res) => {
  try {
    const { parentId, text } = req.body;
    const youtube = getYoutubeClientFromSession(req);
    const response = await youtube.comments.insert({
      part: 'snippet',
      requestBody: {
        snippet: { parentId, textOriginal: text }
      }
    });
    res.json(response.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Delete a comment
router.delete('/comment/:id', async (req, res) => {
  try {
    const youtube = getYoutubeClientFromSession(req);
    await youtube.comments.delete({ id: req.params.id });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Update video title/description
router.put('/video/edit', async (req, res) => {
  try {
    const { videoId, title, description } = req.body;
    const youtube = getYoutubeClientFromSession(req);
    const response = await youtube.videos.update({
      part: 'snippet',
      requestBody: {
        id: videoId,
        snippet: { title, description }
      }
    });
    res.json(response.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
