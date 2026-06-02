import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import Session from '../models/Session';
import User from '../models/User';

interface AuthRequest extends Request {
  user?: any;
}

export const authenticateToken = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Check for session_token in cookies first, then Authorization header
    let token = req.cookies.session_token;
    
    if (!token) {
      const authHeader = req.headers.authorization;
      if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.substring(7);
      }
    }

    if (!token) {
      res.status(401).json({ error: 'Authentication required' });
      return;
    }

    // Check if session exists in database
    const session = await Session.findOne({ session_token: token });
    
    if (!session) {
      res.status(401).json({ error: 'Invalid session' });
      return;
    }

    // Check if session is expired
    let expiresAt = session.expires_at;
    if (typeof expiresAt === 'string') {
      expiresAt = new Date(expiresAt);
    }
    
    const now = new Date();
    if (expiresAt < now) {
      await Session.deleteOne({ session_token: token });
      res.status(401).json({ error: 'Session expired' });
      return;
    }

    // Get user data
    const user = await User.findOne(
      { user_id: session.user_id },
      { _id: 0, password: 0 }
    );

    if (!user) {
      res.status(401).json({ error: 'User not found' });
      return;
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(500).json({ error: 'Authentication failed' });
  }
};
