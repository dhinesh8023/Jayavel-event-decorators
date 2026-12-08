import 'dotenv/config';
import app from './app.js';
import { getStorageMode, purgeExpiredReviews } from './services/datastore.js';

const PORT = process.env.PORT || 5000;

// Clean any expired 30/45-day reviews on startup and every 6 hours
purgeExpiredReviews().catch(() => {});
setInterval(() => {
  purgeExpiredReviews().catch(() => {});
}, 6 * 60 * 60 * 1000);

app.listen(PORT, () => {
  console.log(`Jayavel Backend running on http://localhost:${PORT} [storage: ${getStorageMode()}]`);
});
