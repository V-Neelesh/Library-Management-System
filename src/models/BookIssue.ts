import mongoose, { Document, Schema } from 'mongoose';

export interface BookIssueDocument extends Document {
    book_id: mongoose.Types.ObjectId;
    user_id: mongoose.Types.ObjectId;
    issue_date: Date;
    due_date: Date;
    return_date?: Date;
    status: 'active' | 'returned' | 'overdue';
    fine_amount?: number;
}

const BookIssueSchema = new Schema<BookIssueDocument>({
    book_id: { type: Schema.Types.ObjectId, ref: 'Book', required: true },
    user_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    issue_date: { type: Date, required: true },
    due_date: { type: Date, required: true },
    return_date: Date,
    status: { type: String, enum: ['active', 'returned', 'overdue'], required: true },
    fine_amount: Number,
});

export default mongoose.model<BookIssueDocument>('BookIssue', BookIssueSchema);
