import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

let mongoConnected = false;

export const sanitizeMongoUri = (rawUri: string): string => {
  let uri = rawUri.trim();

  // Fix accidental protocol typo if present
  if (uri.startsWith('mongodb+server://')) {
    uri = uri.replace('mongodb+server://', 'mongodb+srv://');
  }

  // Remove port numbers from mongodb+srv:// URIs as SRV records handle ports
  if (uri.startsWith('mongodb+srv://')) {
    uri = uri.replace(/(mongodb\+srv:\/\/(?:[^@\/]+@)?([^:\/?]+)):[0-9]+/, '$1');
  }

  return uri;
};

export const connectMongoDB = async (): Promise<boolean> => {
  const rawMongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

  if (!rawMongoUri || rawMongoUri.trim() === '' || rawMongoUri.includes('username:password')) {
    console.log('ℹ️ MONGODB_URI not configured or using default template. Operating in hybrid/local mode.');
    return false;
  }

  const mongoUri = sanitizeMongoUri(rawMongoUri);

  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });

    mongoConnected = true;
    console.log('✅ MongoDB Connected Successfully');
    return true;
  } catch (error: any) {
    console.error('❌ MongoDB Connection Error:', error.message || error);
    mongoConnected = false;
    return false;
  }
};

export const isMongoConnected = (): boolean => {
  return mongoConnected && mongoose.connection.readyState === 1;
};

export default connectMongoDB;
