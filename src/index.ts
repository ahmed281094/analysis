
import 'dotenv/config';
import express from 'express';
import { db } from './db.js';
import { sql } from "drizzle-orm";
import websiteRoutes from "./modules/website/website.routes.js";
import analysisRoutes from "./modules/analysis/analysis.routes.js";
const app = express();
app.use(express.json());
app.use("/websites", websiteRoutes);
app.use("/api", analysisRoutes);
app.get("/", async (req, res) => {
  const result = await db.execute(sql`SELECT NOW()`);
  res.json({ ok: true, time: (result as any)[0].now });
});

const PORT = Number(process.env.PORT ?? 4000);
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
