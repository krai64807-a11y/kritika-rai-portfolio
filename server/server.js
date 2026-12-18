import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',').map(origin => origin.trim());

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin) || process.env.NODE_ENV !== 'production') {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  }
}));
app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'Kritika portfolio API' });
});

// Database-free contact endpoint: validates and receives the message.
// It logs the submission on the server; it does not persist or email it.
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Please complete all fields.' });
  }
  if (String(name).trim().length < 2 || !emailPattern.test(String(email).trim()) ||
      String(message).trim().length < 10) {
    return res.status(400).json({ message: 'Please enter valid details. Message must be at least 10 characters.' });
  }

  console.log('New portfolio contact message:', {
    name: String(name).trim(),
    email: String(email).trim(),
    message: String(message).trim(),
    receivedAt: new Date().toISOString()
  });
  return res.status(200).json({ message: 'Your message was received successfully.' });
});

app.use((err, _req, res, _next) => {
  console.error(err.message);
  res.status(500).json({ message: 'Server error.' });
});

app.listen(PORT, () => console.log(`Portfolio API running at http://localhost:${PORT}`));
