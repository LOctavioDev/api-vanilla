import { pool } from '../db/index.js';

export interface User {
  id: number;
  name: string;
  email: string;
  created_at: Date;
}

export class UserModel {
  static async findAll(): Promise<User[]> {
    const result = await pool.query('SELECT id, name, email, created_at FROM users ORDER BY id');
    return result.rows;
  }

  static async findById(id: number): Promise<User | null> {
    const result = await pool.query('SELECT id, name, email, created_at FROM users WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  static async create(name: string, email: string): Promise<User> {
    const result = await pool.query(
      'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id, name, email, created_at',
      [name, email]
    );
    return result.rows[0];
  }

  static async update(id: number, name: string, email: string): Promise<User | null> {
    const result = await pool.query(
      'UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING id, name, email, created_at',
      [name, email, id]
    );
    return result.rows[0] || null;
  }

  static async delete(id: number): Promise<boolean> {
    const result = await pool.query('DELETE FROM users WHERE id = $1', [id]);
    return result.rowCount !== null && result.rowCount > 0;
  }
}