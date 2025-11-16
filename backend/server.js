import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cookieSession from 'cookie-session';
import authRoutes from './routes/auth.js';
import youtubeRoutes from './routes/youtube.js';
import notesRoutes from './routes/notes.js';

dotenv.config();

const app = express();
app.use(helmet());
app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));

app.use(
  cookieSession({
    name: 'session',
    keys: [process.env.SESSION_SECRET || 'dev-secret'],
    maxAge: 24 * 60 * 60 * 1000,
  })
);

const limiter = rateLimit({ windowMs: 60 * 1000, max: 60 });
app.use(limiter);

// connect to Mongo
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Mongo connected'))
  .catch((err) => console.error('Mongo connect error', err));

app.use('/auth', authRoutes);
app.use('/api/youtube', youtubeRoutes);
app.use('/api/notes', notesRoutes);

app.get('/', (req, res) => res.send('YouTube Mini Dashboard API'));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
