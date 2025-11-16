import express from 'express';
import Note from '../models/Note.js';

const router = express.Router();

router.get('/:videoId', async (req, res) => {
  const doc = await Note.findOne({ videoId: req.params.videoId });
  res.json(doc || { videoId: req.params.videoId, notes: [] });
});

router.post('/add', async (req, res) => {
  const { videoId, text } = req.body;
  let doc = await Note.findOne({ videoId });
  if (!doc) doc = await Note.create({ videoId, notes: [] });
  doc.notes.push({ text });
  await doc.save();
  res.json(doc);
});

router.delete('/:videoId/:noteIndex', async (req, res) => {
  const { videoId, noteIndex } = req.params;
  const doc = await Note.findOne({ videoId });
  if (!doc) return res.status(404).json({ error: 'Not found' });
  doc.notes.splice(noteIndex, 1);
  await doc.save();
  res.json(doc);
});

export default router;
