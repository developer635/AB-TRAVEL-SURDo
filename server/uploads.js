import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Vercel's deployment directory is read-only; /tmp is writable for the runtime.
export const UPLOAD_DIR = process.env.VERCEL
  ? path.join('/tmp', 'ab-travel-uploads')
  : path.join(__dirname, '..', 'uploads');

fs.mkdirSync(UPLOAD_DIR, { recursive: true });
