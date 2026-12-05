import express from 'express';
import cors from 'cors';
import theoremRoutes from './routes/theoremRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'MathBook AI API is running'
  });
});

app.use('/api/theorems', theoremRoutes);

export default app;