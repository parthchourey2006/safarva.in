import mongoose, { Schema, Document } from 'mongoose';

export interface ITripRequest extends Document {
  // Personal Info
  name: string;
  mobile: string;
  email: string;
  // Trip Details
  destinations: string[];
  travelDates: string;
  numberOfTravelers: string;
  budget: string;
  // Preferences
  tripType: string;
  hotelPreference: string;
  transportation: string;
  meal: string;
  specialRequirements: string;
  // Admin status
  status: 'new' | 'contacted' | 'in_progress' | 'closed';
  adminNotes: string;
  createdAt: Date;
  updatedAt: Date;
}

const TripRequestSchema: Schema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    destinations: [{ type: String }],
    travelDates: { type: String, required: true },
    numberOfTravelers: { type: String, required: true },
    budget: { type: String, required: true },
    tripType: { type: String, required: true },
    hotelPreference: { type: String, required: true },
    transportation: { type: String, required: true },
    meal: { type: String, required: true },
    specialRequirements: { type: String, default: '' },
    status: {
      type: String,
      enum: ['new', 'contacted', 'in_progress', 'closed'],
      default: 'new',
    },
    adminNotes: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model<ITripRequest>('TripRequest', TripRequestSchema);
