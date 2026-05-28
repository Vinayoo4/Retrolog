import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes';
import snapRoutes from './routes/snapRoutes';
import twittableRoutes from './routes/twittableRoutes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/snap', snapRoutes);
app.use('/api/twittable', twittableRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Backend server listening on port ${PORT}`);
});
