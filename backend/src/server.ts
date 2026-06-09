import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import connectDB from './config/database';

// Load environment variables
dotenv.config();

// Create Express app
const app: Express = express();
const PORT = process.env.PORT || 8001;

// Connect to MongoDB
connectDB();

// Middleware
const allowedOriginsExact = [
  process.env.FRONTEND_URL || 'https://sacred-journeys-in.preview.emergentagent.com',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
];
const allowedOriginPatterns = [
  /\.preview\.emergentagent\.com$/,
  /\.preview\.emergentcf\.cloud$/,
];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, Postman)
    if (!origin) return callback(null, true);

    const trimmed = origin.trim();
    if (allowedOriginsExact.map((o) => o.trim()).includes(trimmed)) {
      return callback(null, true);
    }
    try {
      const host = new URL(trimmed).hostname;
      if (allowedOriginPatterns.some((re) => re.test(host))) {
        return callback(null, true);
      }
    } catch {
      // fall through
    }
    console.warn('CORS rejected origin:', JSON.stringify(origin));
    return callback(null, false);
  },
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.get('/api', (req: Request, res: Response) => {
  res.json({ message: 'Safarva API Server' });
});

// Import routes
import authRoutes from './routes/auth.routes';
import stateRoutes from './routes/state.routes';
import destinationRoutes from './routes/destination.routes';
import packageRoutes from './routes/package.routes';
import tripRequestRoutes from './routes/tripRequest.routes';
import adminRoutes from './routes/admin.routes';
import settingsRoutes from './routes/settings.routes';

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/states', stateRoutes);
app.use('/api/destinations', destinationRoutes);
app.use('/api/packages', packageRoutes);
app.use('/api/trip-requests', tripRequestRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/settings', settingsRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`✅ Safarva Backend running on port ${PORT}`);
});

export default app;
