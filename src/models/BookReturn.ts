import mongoose, { Document, Schema } from 'mongoose';

export interface BookReturnDocument extends Document {
    issue_id: mongoose.Types.ObjectId;
    book_id: mongoose.Types.ObjectId;
    user_id: mongoose.Types.ObjectId;
    return_date: Date;
    book_condition?: string;
    fine_paid?: number;
}

const BookReturnSchema = new Schema<BookReturnDocument>({
    issue_id: { type: Schema.Types.ObjectId, ref: 'BookIssue', required: true },
    book_id: { type: Schema.Types.ObjectId, ref: 'Book', required: true },
    user_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    return_date: { type: Date, required: true },
    book_condition: String,
    fine_paid: Number,
});

export default mongoose.model<BookReturnDocument>('BookReturn', BookReturnSchema);
