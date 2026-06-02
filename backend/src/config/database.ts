import mongoose from 'mongoose';

const connectDB = async (): Promise<void> => {
  try {
    const mongoURL = process.env.MONGO_URL || 'mongodb://localhost:27017';
    const dbName = process.env.DB_NAME || 'safarva_db';
    
    await mongoose.connect(`${mongoURL}/${dbName}`);
    
    console.log('✅ MongoDB Connected - Safarva Database');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error);
    process.exit(1);
  }
};

export default connectDB;
