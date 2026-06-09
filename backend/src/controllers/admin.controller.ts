import { Request, Response } from 'express';

/**
 * Admin login: accepts { username, password } and returns the static ADMIN_TOKEN.
 * Credentials and token come strictly from environment variables.
 */
export const adminLogin = (req: Request, res: Response): void => {
  const { username, password } = req.body || {};
  const expectedUser = process.env.ADMIN_USERNAME;
  const expectedPass = process.env.ADMIN_PASSWORD;
  const adminToken = process.env.ADMIN_TOKEN;

  if (!expectedUser || !expectedPass || !adminToken) {
    res.status(500).json({ error: 'Admin credentials not configured on server' });
    return;
  }

  if (!username || !password) {
    res.status(400).json({ error: 'Username and password are required' });
    return;
  }

  if (username !== expectedUser || password !== expectedPass) {
    res.status(401).json({ error: 'Invalid credentials' });
    return;
  }

  res.json({ message: 'Login successful', token: adminToken });
};

/**
 * Verify a previously-issued admin token (used by the frontend to confirm a stored token).
 */
export const adminVerify = (_req: Request, res: Response): void => {
  res.json({ valid: true });
};
