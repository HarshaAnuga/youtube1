import mongoose from 'mongoose';

const NoteSchema = new mongoose.Schema({
  videoId: { type: String, required: true },
  notes: [{ text: String, createdAt: { type: Date, default: Date.now } }]
});

export default mongoose.model('Note', NoteSchema);
