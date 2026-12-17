import express from 'express';
import routes from './routes/applications.js';

const app = express();
app.use(express.json({ limit: '10kb' }));
app.use('/api/applications', routes);
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// Express 5 forwards errors from async handlers to this function.
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ message: err.message });
  }
  if (err.status && err.status < 500) return res.status(err.status).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server' });
});

export default app;
