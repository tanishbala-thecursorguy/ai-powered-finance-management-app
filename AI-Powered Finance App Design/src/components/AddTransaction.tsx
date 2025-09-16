import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ArrowLeft, Plus, Minus } from 'lucide-react';

interface AddTransactionProps {
  navigate: (screen: any) => void;
  addTransaction: (transaction: any) => void;
}

const categories = {
  expense: [
    'Food & Dining',
    'Transportation', 
    'Shopping',
    'Entertainment',
    'Bills & Utilities',
    'Healthcare',
    'Education',
    'Travel',
    'Other'
  ],
  income: [
    'Salary',
    'Freelance',
    'Investment',
    'Gift',
    'Other'
  ]
};

const categoryIcons: { [key: string]: string } = {
  'Food & Dining': '🍽️',
  'Transportation': '🚗',
  'Shopping': '🛍️',
  'Entertainment': '🎬',
  'Bills & Utilities': '📄',
  'Healthcare': '🏥',
  'Education': '📚',
  'Travel': '✈️',
  'Salary': '💼',
  'Freelance': '💻',
  'Investment': '📈',
  'Gift': '🎁',
  'Other': '📦'
};

export function AddTransaction({ navigate, addTransaction }: AddTransactionProps) {
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || !category) return;

    const transaction = {
      amount: parseFloat(amount),
      category,
      type,
      date,
      notes
    };

    addTransaction(transaction);
    navigate('dashboard');
  };

  return (
    <div className="h-screen bg-background overflow-auto">
      <div className="max-w-md mx-auto p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center space-x-4 mb-8"
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('dashboard')}
            className="rounded-full p-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1>Add Transaction</h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="border-0 shadow-xl">
            <CardHeader>
              <CardTitle>New Transaction</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Type Toggle */}
              <div className="space-y-3">
                <Label>Transaction Type</Label>
                <div className="grid grid-cols-2 gap-3">
                  <motion.div
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      type="button"
                      variant={type === 'expense' ? 'default' : 'outline'}
                      onClick={() => {
                        setType('expense');
                        setCategory('');
                      }}
                      className={`w-full py-6 rounded-xl ${
                        type === 'expense' 
                          ? 'bg-red-600 hover:bg-red-700 text-white' 
                          : 'border-red-200 text-red-600 hover:bg-red-50'
                      }`}
                    >
                      <Minus className="w-4 h-4 mr-2" />
                      Expense
                    </Button>
                  </motion.div>
                  <motion.div
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      type="button"
                      variant={type === 'income' ? 'default' : 'outline'}
                      onClick={() => {
                        setType('income');
                        setCategory('');
                      }}
                      className={`w-full py-6 rounded-xl ${
                        type === 'income' 
                          ? 'bg-green-600 hover:bg-green-700 text-white' 
                          : 'border-green-200 text-green-600 hover:bg-green-50'
                      }`}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Income
                    </Button>
                  </motion.div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Amount */}
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                      $
                    </span>
                    <Input
                      id="amount"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="pl-8 py-6 rounded-xl text-lg"
                      required
                    />
                  </div>
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={category} onValueChange={setCategory} required>
                    <SelectTrigger className="py-6 rounded-xl">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories[type].map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          <div className="flex items-center space-x-3">
                            <span className="text-lg">{categoryIcons[cat]}</span>
                            <span>{cat}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="py-6 rounded-xl"
                    required
                  />
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Add a note about this transaction..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="rounded-xl resize-none"
                    rows={3}
                  />
                </div>

                {/* Submit Button */}
                <motion.div
                  whileTap={{ scale: 0.95 }}
                  className="pt-4"
                >
                  <Button
                    type="submit"
                    className={`w-full py-6 rounded-xl text-white ${
                      type === 'income' 
                        ? 'bg-green-600 hover:bg-green-700' 
                        : 'bg-red-600 hover:bg-red-700'
                    }`}
                    disabled={!amount || !category}
                  >
                    Add {type === 'income' ? 'Income' : 'Expense'}
                  </Button>
                </motion.div>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Amount Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6"
        >
          <Label className="block mb-3">Quick Amounts</Label>
          <div className="grid grid-cols-4 gap-2">
            {[10, 25, 50, 100].map((quickAmount) => (
              <Button
                key={quickAmount}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setAmount(quickAmount.toString())}
                className="rounded-xl py-4"
              >
                ${quickAmount}
              </Button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}