"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from 'date-fns';
import { CalendarIcon, Edit, PlusCircle, Trash2 } from "lucide-react";
import { useEffect, useState } from 'react';

// Define Expense type
interface Expense {
  _id: string;
  amount: number;
  category: string;
  note: string;
  date: string;
}

const CATEGORIES = ['Food', 'Travel', 'Bills', 'Shopping', 'Other'];

export default function HomePage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([]);
  const [total, setTotal] = useState(0);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentExpense, setCurrentExpense] = useState<Partial<Expense> | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('All');
  
  const today = new Date();
  const [filterMonth, setFilterMonth] = useState<string>(format(today, 'yyyy-MM'));

  // Fetch expenses based on filters
  const fetchExpenses = async () => {
    let url = '/api/expenses?';
    if (filterCategory !== 'All') url += `category=${filterCategory}&`;
    if (filterMonth) url += `month=${filterMonth}`;
    
    const response = await fetch(url);
    const data = await response.json();
    if (data.success) {
      setExpenses(data.data);
      setFilteredExpenses(data.data);
      setTotal(data.total);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, [filterCategory, filterMonth]);
  
  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: Partial<Expense> = {
      amount: parseFloat(formData.get('amount') as string),
      category: formData.get('category') as string,
      note: formData.get('note') as string,
      date: currentExpense?.date,
    };

    if (!data.amount || !data.category || !data.date) {
      alert("Please fill all required fields.");
      return;
    }

    const method = currentExpense?._id ? 'PUT' : 'POST';
    const url = currentExpense?._id ? `/api/expenses/${currentExpense._id}` : '/api/expenses';
    
    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      fetchExpenses();
      setIsDialogOpen(false);
      setCurrentExpense(null);
    } else {
      alert('Failed to save expense.');
    }
  };

  const handleEdit = (expense: Expense) => {
    setCurrentExpense({ ...expense, date: expense.date });
    setIsDialogOpen(true);
  };
  
  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this expense?')) {
      const response = await fetch(`/api/expenses/${id}`, { method: 'DELETE' });
      if (response.ok) {
        fetchExpenses();
      } else {
        alert('Failed to delete expense.');
      }
    }
  };

  const getCategorySummary = () => {
    const summary = filteredExpenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {} as Record<string, number>);
    return Object.entries(summary).sort(([, a], [, b]) => b - a);
  };

  return (
    <div className="container mx-auto p-4 md:p-8 bg-gray-50 min-h-screen">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">Expense Tracker</h1>
        <p className="text-gray-500">Manage your finances with ease.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column: Summary and Add Expense */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">
                ₹{total.toFixed(2)}
              </div>
              <p className="text-sm text-gray-500">Total spent in the selected period</p>
              <div className="mt-4 space-y-2">
                {getCategorySummary().map(([category, amount]) => (
                   <div key={category} className="flex justify-between items-center">
                     <span className="text-sm font-medium">{category}</span>
                     <span className="text-sm font-semibold">₹{amount.toFixed(2)}</span>
                   </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="w-full" onClick={() => setCurrentExpense({ date: new Date().toISOString() })}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add New Expense
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{currentExpense?._id ? 'Edit Expense' : 'Add New Expense'}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="amount">Amount</Label>
                  <Input id="amount" name="amount" type="number" step="0.01" defaultValue={currentExpense?.amount} required />
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                   <Select name="category" defaultValue={currentExpense?.category} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {CATEGORIES.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                      </SelectContent>
                    </Select>
                </div>
                <div>
                  <Label htmlFor="date">Date</Label>
                   <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {currentExpense?.date ? format(new Date(currentExpense.date), 'PPP') : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={currentExpense?.date ? new Date(currentExpense.date) : new Date()}
                        onSelect={(date) => setCurrentExpense(prev => ({...prev, date: date?.toISOString()}))}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                 <div>
                  <Label htmlFor="note">Note (Optional)</Label>
                  <Input id="note" name="note" defaultValue={currentExpense?.note} />
                </div>
                <Button type="submit" className="w-full">{currentExpense?._id ? 'Save Changes' : 'Add Expense'}</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Right column: Filters and Expense List */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Your Expenses</CardTitle>
               <div className="flex items-center space-x-4 pt-4">
                  <Input 
                      type="month"
                      value={filterMonth}
                      onChange={(e) => setFilterMonth(e.target.value)}
                      className="w-48"
                  />
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filter by category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Categories</SelectItem>
                      {CATEGORIES.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Note</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredExpenses.length > 0 ? (
                    filteredExpenses.map((expense) => (
                      <TableRow key={expense._id}>
                        <TableCell>{format(new Date(expense.date), 'dd MMM, yyyy')}</TableCell>
                        <TableCell>{expense.category}</TableCell>
                        <TableCell>{expense.note}</TableCell>
                        <TableCell className="text-right font-medium">₹{expense.amount.toFixed(2)}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" onClick={() => handleEdit(expense)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(expense._id)}>
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center">No expenses found for this period.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}