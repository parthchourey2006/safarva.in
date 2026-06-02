import mongoose, { Schema, Document } from 'mongoose';

interface DayItinerary {
  day: number;
  title: string;
  description: string;
  activities: string[];
}

export interface IPackage extends Document {
  name: string;
  slug: string;
  destination: mongoose.Types.ObjectId;
  description: string;
  duration: string;
  price: number;
  images: string[];
  itinerary: DayItinerary[];
  inclusions: string[];
  exclusions: string[];
  hotelDetails: string;
  transportation: string;
  termsAndConditions: string;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const PackageSchema: Schema = new Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  destination: { type: Schema.Types.ObjectId, ref: 'Destination', required: true },
  description: { type: String, required: true },
  duration: { type: String, required: true },
  price: { type: Number, required: true },
  images: [{ type: String }],
  itinerary: [{
    day: Number,
    title: String,
    description: String,
    activities: [String]
  }],
  inclusions: [{ type: String }],
  exclusions: [{ type: String }],
  hotelDetails: { type: String },
  transportation: { type: String },
  termsAndConditions: { type: String },
  isFeatured: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export default mongoose.model<IPackage>('Package', PackageSchema);
