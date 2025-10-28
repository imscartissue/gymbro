import pkg from "pg";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const { Pool } = pkg;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});


pool.on("connect", () => {
  console.log("✅ Connected to Postgres (pool)");
});

pool.on("error", (err) => {
  console.error("Unexpected Postgres error", err);
  process.exit(-1);
});

export default pool;
