import { pool } from "./db";

async function db() {
    try {
        const result = await pool.query("SELECT NOW()")
        console.log("Database time:", result.rows[0])
    } catch(error) {
        console.error("DB error:", error)
    } finally {
        await pool.end()
    }
}

db();