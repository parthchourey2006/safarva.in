import mongoose, { Schema, Document } from 'mongoose';

export interface ISiteSettings extends Document {
  // Footer / brand identity
  brandName: string;
  aboutText: string;
  copyrightText: string;
  // Contact info
  contactPhone: string;
  contactEmail: string;
  contactAddress: string;
  // Social links
  facebookUrl: string;
  twitterUrl: string;
  instagramUrl: string;
  updatedAt: Date;
  createdAt: Date;
}

const SiteSettingsSchema: Schema = new Schema(
  {
    brandName: { type: String, default: 'Safarva' },
    aboutText: {
      type: String,
      default:
        'Your trusted travel partner for unforgettable journeys across India. Customized packages, verified partners, and 24x7 support.',
    },
    copyrightText: { type: String, default: '© 2025 Safarva. All rights reserved.' },
    contactPhone: { type: String, default: '+91 1234567890' },
    contactEmail: { type: String, default: 'info@safarva.com' },
    contactAddress: { type: String, default: 'New Delhi, India' },
    facebookUrl: { type: String, default: '' },
    twitterUrl: { type: String, default: '' },
    instagramUrl: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model<ISiteSettings>('SiteSettings', SiteSettingsSchema);
