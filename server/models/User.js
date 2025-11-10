import { pool } from "../helper/db.js";

export const createUser = async (email, hashedPassword) => {
    const result = await pool.query(
    "INSERT INTO account (email, password) VALUES ($1, $2) RETURNING *",
    [email, hashedPassword]
  );
    return result.rows[0]
};

export const findUser = async(email)=>{
    const result =  await pool.query("SELECT * FROM account WHERE email=$1", [email])
    return result.rows[0] || null
}
