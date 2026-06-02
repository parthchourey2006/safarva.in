import mongoose, { Schema, Document } from 'mongoose';
import * as uuid from 'uuid';

const uuidv4 = uuid.v4;

export interface IUser extends Document {
  user_id: string;
  name: string;
  email: string;
  password?: string;
  mobile?: string;
  googleId?: string;
  picture?: string;
  role: 'user' | 'admin';
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema({
  user_id: { 
    type: String, 
    required: true, 
    unique: true,
    default: () => `user_${uuidv4().substring(0, 12)}`
  },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String },
  mobile: { type: String },
  googleId: { type: String },
  picture: { type: String },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  isVerified: { type: Boolean, default: false }
}, {
  timestamps: true
});

export default mongoose.model<IUser>('User', UserSchema);
