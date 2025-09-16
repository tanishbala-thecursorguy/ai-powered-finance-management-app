import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';
import { Plus, TrendingUp, Target, Brain, Eye, Settings, PlusCircle, Wallet, MessageCircle, Bot } from 'lucide-react';

interface DashboardProps {
  navigate: (screen: any) => void;
  user: any;
  balance: number;
  transactions: any[];
  connectedBanks: any[];
  syncBankData: (bankId: string) => Promise<void>;
}

export function Dashboard({ navigate, user, balance, transactions, connectedBanks, syncBankData }: DashboardProps) {
  const [animatedBalance, setAnimatedBalance] = useState(0);

  // Animate balance counter
  useEffect(() => {
    const duration = 1000;
    const steps = 50;
    const increment = balance / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      current += increment;
      step++;
      
      if (step >= steps) {
        setAnimatedBalance(balance);
        clearInterval(timer);
      } else {
        setAnimatedBalance(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [balance]);

  // Get current time greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  // Calculate monthly data for chart
  const getMonthlyData = () => {
    const currentMonth = new Date().getMonth();
    const monthlyIncome = transactions
      .filter(t => t.type === 'income' && new Date(t.date).getMonth() === currentMonth)
      .reduce((sum, t) => sum + t.amount, 0);
    
    const monthlyExpenses = transactions
      .filter(t => t.type === 'expense' && new Date(t.date).getMonth() === currentMonth)
      .reduce((sum, t) => sum + t.amount, 0);

    return [
      { name: 'Income', amount: monthlyIncome, color: '#10b981' },
      { name: 'Expenses', amount: monthlyExpenses, color: '#ef4444' }
    ];
  };

  const monthlyData = getMonthlyData();

  const quickActions = [
    {
      icon: PlusCircle,
      label: 'Add Expense',
      action: () => navigate('add-transaction'),
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Wallet,
      label: 'Add Income',
      action: () => navigate('add-transaction'),
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Bot,
      label: 'AI Assistant',
      action: () => navigate('ai-chatbot'),
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      icon: Target,
      label: 'Budget Goals',
      action: () => navigate('budget-goals'),
      color: 'from-blue-500 to-blue-600'
    }
  ];

  return (
    <div className="h-screen bg-background overflow-auto">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center space-x-4">
            <Avatar className="w-12 h-12">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h1>{getGreeting()}, {user?.name?.split(' ')[0]} 👋</h1>
              <p className="text-muted-foreground">Ready to manage your finances?</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('profile')}
            className="rounded-full p-2"
          >
            <Settings className="w-5 h-5" />
          </Button>
        </motion.div>

        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground border-0 shadow-2xl">
            <CardContent className="p-8">
              <div className="text-center">
                <p className="text-primary-foreground/80 mb-2">Total Balance</p>
                <motion.h2
                  className="text-4xl font-bold mb-4"
                  key={animatedBalance}
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  ${animatedBalance.toLocaleString()}
                </motion.h2>
                <div className="flex items-center justify-center space-x-2 text-primary-foreground/80">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm">
                    {balance >= 0 ? '+' : ''}${Math.abs(balance - (transactions.length > 5 ? transactions[5].amount : 0)).toLocaleString()} this month
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 gap-4"
        >
          {quickActions.map((action, index) => (
            <motion.div
              key={action.label}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card 
                className="cursor-pointer hover:shadow-lg transition-all duration-300 border-0 shadow-md"
                onClick={action.action}
              >
                <CardContent className="p-6 text-center">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} mx-auto mb-3 flex items-center justify-center`}>
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="font-medium">{action.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Monthly Overview Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="shadow-md border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3>Monthly Overview</h3>
                <Button variant="ghost" size="sm">
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                      {monthlyData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="shadow-md border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3>Recent Transactions</h3>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => navigate('transactions')}
                >
                  View All
                </Button>
              </div>
              <div className="space-y-4">
                {transactions.slice(0, 5).map((transaction, index) => (
                  <motion.div
                    key={transaction.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 rounded-xl bg-muted/30"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                      }`}>
                        {transaction.type === 'income' ? '+' : '-'}
                      </div>
                      <div>
                        <p className="font-medium">{transaction.category}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(transaction.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className={`font-semibold ${
                      transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString()}
                    </div>
                  </motion.div>
                ))}
                {transactions.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Wallet className="w-12 h-12 mx-auto mb-4 opacity-30" />
                    <p>No transactions yet</p>
                    <p className="text-sm">Add your first transaction to get started</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}