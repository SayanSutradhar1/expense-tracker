import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Expense from '@/models/Expense.model';

interface Params {
  id: string;
}

export async function PUT(request: NextRequest, { params }: { params: Promise<Params> }) {
  try {
    await dbConnect();
    const { id } = await params;
    const body = await request.json();
    const updatedExpense = await Expense.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });
    if (!updatedExpense) {
      return NextResponse.json({ success: false, error: 'Expense not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: updatedExpense });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 400 });
  }
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<Params> }) {
  try {
    await dbConnect();
    const { id } = await params;
    const deletedExpense = await Expense.deleteOne({ _id: id });
    if (deletedExpense.deletedCount === 0) {
      return NextResponse.json({ success: false, error: 'Expense not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: {} });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 400 });
  }
}