import mongoose, { Document, Schema } from 'mongoose';

export interface BookDocument extends Document {
  title: string;
  author: string;
  isbn: string;
  publication_year?: number;
  publisher?: string;
  category?: string;
  description?: string;
  cover_image?: string;
  total_copies: number;
  available_copies: number;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

const BookSchema = new Schema<BookDocument>({
  title: { type: String, required: true },
  author: { type: String, required: true },
  isbn: { type: String, required: true },
  publication_year: Number,
  publisher: String,
  category: String,
  description: String,
  cover_image: String,
  total_copies: { type: Number, required: true },
  available_copies: { type: Number, required: true },
  is_active: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

export default mongoose.model<BookDocument>('Book', BookSchema);