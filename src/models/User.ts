import mongoose, { Document, Schema } from 'mongoose';

export interface UserDocument extends Document {
  user_id: string;
  user_name: string;
  user_type: 'admin' | 'student';
  email: string;
  phone?: string;
  password: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

const UserSchema = new Schema<UserDocument>({
  user_id: { type: String, required: true, unique: true },
  user_name: { type: String, required: true },
  user_type: { type: String, enum: ['admin', 'student'], required: true },
  email: { type: String, required: true, unique: true },
  phone: String,
  password: { type: String, required: true },
  is_active: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

export default mongoose.model<UserDocument>('User', UserSchema);