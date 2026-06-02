import mongoose, { Schema, Document } from 'mongoose';

export interface IDestination extends Document {
  name: string;
  slug: string;
  state: mongoose.Types.ObjectId;
  description: string;
  images: string[];
  bestTimeToVisit: string;
  activities: string[];
  attractions: string[];
  travelTips: string;
  categories: ('Popular' | 'Trending' | 'Family' | 'Adventure' | 'Honeymoon' | 'Spiritual' | 'Underrated')[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const DestinationSchema: Schema = new Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  state: { type: Schema.Types.ObjectId, ref: 'State', required: true },
  description: { type: String, required: true },
  images: [{ type: String }],
  bestTimeToVisit: { type: String },
  activities: [{ type: String }],
  attractions: [{ type: String }],
  travelTips: { type: String },
  categories: [{
    type: String,
    enum: ['Popular', 'Trending', 'Family', 'Adventure', 'Honeymoon', 'Spiritual', 'Underrated']
  }],
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export default mongoose.model<IDestination>('Destination', DestinationSchema);
