import { Request, Response, NextFunction } from 'express';

/**
 * Lightweight admin auth using a static API token from env.
 * Frontend stores the token (received from /api/admin/login) in localStorage
 * and sends it as `Authorization: Bearer <token>` header.
 */
export const requireAdmin = (req: Request, res: Response, next: NextFunction): void => {
  const adminToken = process.env.ADMIN_TOKEN;
  if (!adminToken) {
    res.status(500).json({ error: 'Server admin token not configured' });
    return;
  }

  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';

  if (!token || token !== adminToken) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  next();
};
