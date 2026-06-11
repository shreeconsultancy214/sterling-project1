// Load environment variables first
const dns = require('dns');
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {
  console.warn(e);
}
require('dotenv').config({ path: '.env.local' });

// Then run the seed script with tsx
require('tsx/cjs');
const seedAll = require('./seedAll.ts').default;

seedAll()
  .then(() => {
    console.log("✅ Seed completed successfully");
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  });
