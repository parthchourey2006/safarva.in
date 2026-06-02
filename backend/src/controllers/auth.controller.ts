import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import * as uuid from 'uuid';
import User from '../models/User';
import Session from '../models/Session';
import axios from 'axios';

const uuidv4 = uuid.v4;

// Helper function to create session
const createSession = async (userId: string): Promise<string> => {
  const sessionToken = `session_${uuidv4()}`;
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7); // 7 days expiry

  await Session.create({
    user_id: userId,
    session_token: sessionToken,
    expires_at: expiresAt,
    created_at: new Date()
  });

  return sessionToken;
};

// Register with email/password
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, mobile } = req.body;

    // Validation
    if (!name || !email || !password) {
      res.status(400).json({ error: 'Name, email, and password are required' });
      return;
    }

    // Check if user exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      res.status(400).json({ error: 'Email already registered' });
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      user_id: `user_${uuidv4().substring(0, 12)}`,
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      mobile,
      role: 'user',
      isVerified: false
    });

    // Create session
    const sessionToken = await createSession(user.user_id);

    // Set cookie
    res.cookie('session_token', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      path: '/'
    });

    // Return user data (exclude password)
    const userData = await User.findOne(
      { user_id: user.user_id },
      { _id: 0, password: 0 }
    );

    res.status(201).json({ 
      message: 'Registration successful', 
      user: userData,
      session_token: sessionToken 
    });
  } catch (error: any) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
};

// Login with email/password
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required' });
      return;
    }

    // Find user
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !user.password) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    // Create session
    const sessionToken = await createSession(user.user_id);

    // Set cookie
    res.cookie('session_token', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/'
    });

    // Return user data (exclude password)
    const userData = await User.findOne(
      { user_id: user.user_id },
      { _id: 0, password: 0 }
    );

    res.json({ 
      message: 'Login successful', 
      user: userData,
      session_token: sessionToken 
    });
  } catch (error: any) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
};

// Google OAuth callback - Exchange session_id for user data
export const googleCallback = async (req: Request, res: Response): Promise<void> => {
  try {
    const { session_id } = req.body;

    if (!session_id) {
      res.status(400).json({ error: 'session_id is required' });
      return;
    }

    // Call Emergent Auth API to get user data
    const response = await axios.get(
      'https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data',
      {
        headers: {
          'X-Session-ID': session_id
        }
      }
    );

    const { id, email, name, picture, session_token } = response.data;

    // Check if user exists
    let user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      // Create new user
      user = await User.create({
        user_id: `user_${uuidv4().substring(0, 12)}`,
        name,
        email: email.toLowerCase(),
        googleId: id,
        picture,
        role: 'user',
        isVerified: true
      });
    } else {
      // Update existing user
      if (!user.googleId) {
        user.googleId = id;
      }
      if (!user.picture && picture) {
        user.picture = picture;
      }
      user.isVerified = true;
      await user.save();
    }

    // Store session in database
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await Session.create({
      user_id: user.user_id,
      session_token,
      expires_at: expiresAt,
      created_at: new Date()
    });

    // Set cookie
    res.cookie('session_token', session_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/'
    });

    // Return user data
    const userData = await User.findOne(
      { user_id: user.user_id },
      { _id: 0, password: 0 }
    );

    res.json({ 
      message: 'Google authentication successful', 
      user: userData,
      session_token 
    });
  } catch (error: any) {
    console.error('Google callback error:', error);
    res.status(500).json({ 
      error: 'Google authentication failed',
      details: error.response?.data || error.message 
    });
  }
};

// Get current user
export const getCurrentUser = async (req: any, res: Response): Promise<void> => {
  try {
    res.json({ user: req.user });
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({ error: 'Failed to get user data' });
  }
};

// Logout
export const logout = async (req: any, res: Response): Promise<void> => {
  try {
    const token = req.cookies.session_token || req.headers.authorization?.substring(7);

    if (token) {
      await Session.deleteOne({ session_token: token });
    }

    res.clearCookie('session_token', { path: '/' });
    res.json({ message: 'Logout successful' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ error: 'Logout failed' });
  }
};
