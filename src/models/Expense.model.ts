import mongoose, { Schema, Document, models, Model } from 'mongoose';

export interface IExpense extends Document {
  amount: number;
  category: string;
  note: string;
  date: Date;
}

const ExpenseSchema: Schema<IExpense> = new Schema({
  amount: {
    type: Number,
    required: [true, 'Please provide an amount for this expense.'],
  },
  category: {
    type: String,
    required: [true, 'Please select a category.'],
    enum: ['Food', 'Travel', 'Bills', 'Shopping', 'Other'],
  },
  note: {
    type: String,
    trim: true,
  },
  date: {
    type: Date,
    required: [true, 'Please provide a date.'],
  },
}, {
  timestamps: true,
});

// Avoid recompiling the model
const Expense: Model<IExpense> = models.Expense || mongoose.model<IExpense>('Expense', ExpenseSchema);

export default Expense;