import mongoose, { Schema, Document } from 'mongoose';

export interface ISession extends Document {
  user_id: string;
  session_token: string;
  expires_at: Date;
  created_at: Date;
}

const SessionSchema: Schema = new Schema({
  user_id: { type: String, required: true, index: true },
  session_token: { type: String, required: true, unique: true, index: true },
  expires_at: { type: Date, required: true },
  created_at: { type: Date, default: Date.now }
}, {
  timestamps: false
});

// Create TTL index to auto-delete expired sessions
SessionSchema.index({ expires_at: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model<ISession>('Session', SessionSchema);
