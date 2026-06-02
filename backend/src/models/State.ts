import mongoose, { Schema, Document } from 'mongoose';

export interface IState extends Document {
  name: string;
  slug: string;
  description: string;
  bannerImage: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const StateSchema: Schema = new Schema({
  name: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  bannerImage: { type: String },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export default mongoose.model<IState>('State', StateSchema);
