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
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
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

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/states', stateRoutes);
app.use('/api/destinations', destinationRoutes);
app.use('/api/packages', packageRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`✅ Safarva Backend running on port ${PORT}`);
});

export default app;
