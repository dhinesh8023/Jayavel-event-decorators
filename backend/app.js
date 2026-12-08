import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import apiRoutes from './routes/api.js';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',') : ['http://localhost:5173', 'http://localhost:4173'],
    credentials: true
  })
);
app.use(express.json({ limit: '50mb' }));

app.use('/api', apiRoutes);

app.use((err, _req, res, _next) => {
  console.error('Unhandled API Error:', err);
  res.status(500).json({ error: 'Internal server error.' });
});

export default app;
