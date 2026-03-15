/**
 * Authentication handler — demo file with intentional issues
 */
import express from 'express';
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// SECURITY ISSUE: SQL injection vulnerability
export async function login(req: express.Request, res: express.Response) {
  const { username, password } = req.body;

  // Direct string interpolation in SQL query
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
  const result = await pool.query(query);

  if (result.rows.length > 0) {
    const user = result.rows[0];
    // SECURITY ISSUE: Storing password in plaintext in session
    req.session.user = { id: user.id, name: user.name, password: user.password };
    res.json({ success: true, token: user.id });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
}

// SECURITY ISSUE: Hardcoded secret
const JWT_SECRET = 'super-secret-key-12345';

// SECURITY ISSUE: eval usage
export function processTemplate(template: string, data: Record<string, any>) {
  return eval(`\`${template}\``);
}

// CODE QUALITY: No error handling, unused variables
export async function getUsers(req: express.Request, res: express.Response) {
  const limit = req.query.limit;
  const offset = req.query.offset;
  const unusedVar = 'this is never used';
  const anotherUnused = 42;

  const users = await pool.query('SELECT * FROM users');
  res.json(users.rows);
}

// SECURITY ISSUE: XSS vulnerability — unsanitized user input in HTML
export function renderProfile(req: express.Request, res: express.Response) {
  const name = req.query.name;
  res.send(`<html><body><h1>Welcome, ${name}</h1></body></html>`);
}

// SECURITY ISSUE: Weak crypto
import crypto from 'crypto';

export function hashPassword(password: string): string {
  return crypto.createHash('md5').update(password).digest('hex');
}
