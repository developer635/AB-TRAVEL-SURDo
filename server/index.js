import 'dotenv/config';
import app from './app.js';
import { initDatabase } from './db.js';

const PORT = process.env.PORT || 5001;

// Initialize DB compatibility & connection
await initDatabase();

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 AB Travel Surdo API Server running on http://localhost:${PORT}`);
});
