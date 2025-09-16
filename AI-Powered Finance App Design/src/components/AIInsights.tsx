import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line } from 'recharts';
import { ArrowLeft, Brain, TrendingUp, TrendingDown, AlertTriangle, Lightbulb, Target, DollarSign, MessageCircle, Bot } from 'lucide-react';

interface AIInsightsProps {
  navigate: (screen: any) => void;
  transactions: any[];
  balance: number;
}

export function AIInsights({ navigate, transactions, balance }: AIInsightsProps) {
  const [selectedInsight, setSelectedInsight] = useState<any>(null);

  // Calculate spending by category
  const getSpendingByCategory = () => {
    const categorySpending: { [key: string]: number } = {};
    
    transactions
      .filter(t => t.type === 'expense')
      .forEach(transaction => {
        categorySpending[transaction.category] = (categorySpending[transaction.category] || 0) + transaction.amount;
      });

    return Object.entries(categorySpending)
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount);
  };

  // Calculate monthly trends
  const getMonthlyTrends = () => {
    const monthlyData: { [key: string]: { income: number; expenses: number } } = {};
    
    transactions.forEach(transaction => {
      const monthKey = new Date(transaction.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { income: 0, expenses: 0 };
      }
      
      if (transaction.type === 'income') {
        monthlyData[monthKey].income += transaction.amount;
      } else {
        monthlyData[monthKey].expenses += transaction.amount;
      }
    });

    return Object.entries(monthlyData)
      .map(([month, data]) => ({
        month,
        income: data.income,
        expenses: data.expenses,
        savings: data.income - data.expenses
      }))
      .slice(-6); // Last 6 months
  };

  const spendingData = getSpendingByCategory();
  const monthlyTrends = getMonthlyTrends();

  // Generate AI insights
  const generateInsights = () => {
    const insights = [];
    
    // Spending pattern insights
    if (spendingData.length > 0) {
      const topCategory = spendingData[0];
      const topCategoryPercentage = (topCategory.amount / spendingData.reduce((sum, cat) => sum + cat.amount, 0)) * 100;
      
      if (topCategoryPercentage > 40) {
        insights.push({
          type: 'warning',
          title: 'High Spending Category',
          description: `${topCategory.category} accounts for ${topCategoryPercentage.toFixed(1)}% of your expenses`,
          suggestion: `Consider reducing ${topCategory.category} expenses by 10-15% to improve your savings rate`,
          icon: AlertTriangle,
          color: 'text-orange-600'
        });
      }
    }

    // Monthly trend insights
    if (monthlyTrends.length >= 2) {
      const currentMonth = monthlyTrends[monthlyTrends.length - 1];
      const previousMonth = monthlyTrends[monthlyTrends.length - 2];
      
      const expenseChange = ((currentMonth.expenses - previousMonth.expenses) / previousMonth.expenses) * 100;
      
      if (expenseChange > 15) {
        insights.push({
          type: 'alert',
          title: 'Spending Increase Alert',
          description: `Your expenses increased by ${expenseChange.toFixed(1)}% compared to last month`,
          suggestion: 'Review your recent purchases and identify areas where you can cut back',
          icon: TrendingUp,
          color: 'text-red-600'
        });
      } else if (expenseChange < -10) {
        insights.push({
          type: 'positive',
          title: 'Great Job Saving!',
          description: `You reduced expenses by ${Math.abs(expenseChange).toFixed(1)}% this month`,
          suggestion: 'Keep up the good work! Consider investing these savings for long-term growth',
          icon: TrendingDown,
          color: 'text-green-600'
        });
      }
    }

    // Balance insights
    if (balance < 0) {
      insights.push({
        type: 'critical',
        title: 'Negative Balance Alert',
        description: 'Your expenses exceed your income',
        suggestion: 'Focus on reducing non-essential expenses and consider additional income sources',
        icon: AlertTriangle,
        color: 'text-red-600'
      });
    } else if (balance > 5000) {
      insights.push({
        type: 'opportunity',
        title: 'Investment Opportunity',
        description: `You have $${balance.toLocaleString()} available`,
        suggestion: 'Consider investing a portion of your surplus in index funds or high-yield accounts',
        icon: Target,
        color: 'text-blue-600'
      });
    }

    // General savings tips
    insights.push({
      type: 'tip',
      title: 'Smart Saving Tip',
      description: 'Follow the 50/30/20 rule: 50% needs, 30% wants, 20% savings',
      suggestion: 'Automate your savings to ensure consistent progress toward your financial goals',
      icon: Lightbulb,
      color: 'text-purple-600'
    });

    return insights;
  };

  const insights = generateInsights();

  const chartColors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4'];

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
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('dashboard')}
              className="rounded-full p-2"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1>AI Insights</h1>
              <p className="text-muted-foreground">Personalized financial analysis</p>
            </div>
          </div>
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <Card className="border-0 shadow-md">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl mx-auto mb-3 flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
              <p className="text-sm text-muted-foreground mb-1">Monthly Income</p>
              <p className="text-2xl font-bold">
                ${monthlyTrends.length > 0 ? monthlyTrends[monthlyTrends.length - 1]?.income.toLocaleString() || '0' : '0'}
              </p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-md">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded-xl mx-auto mb-3 flex items-center justify-center">
                <TrendingDown className="w-6 h-6" />
              </div>
              <p className="text-sm text-muted-foreground mb-1">Monthly Expenses</p>
              <p className="text-2xl font-bold">
                ${monthlyTrends.length > 0 ? monthlyTrends[monthlyTrends.length - 1]?.expenses.toLocaleString() || '0' : '0'}
              </p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-md">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl mx-auto mb-3 flex items-center justify-center">
                <DollarSign className="w-6 h-6" />
              </div>
              <p className="text-sm text-muted-foreground mb-1">Avg. Savings Rate</p>
              <p className="text-2xl font-bold">
                {monthlyTrends.length > 0 ? (
                  (monthlyTrends.reduce((sum, month) => sum + (month.income > 0 ? (month.savings / month.income) * 100 : 0), 0) / monthlyTrends.length).toFixed(1)
                ) : '0'}%
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Spending by Category */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Spending by Category</CardTitle>
              </CardHeader>
              <CardContent>
                {spendingData.length > 0 ? (
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={spendingData}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          dataKey="amount"
                          label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`}
                        >
                          {spendingData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    No expense data available
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Monthly Trends */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Monthly Trends</CardTitle>
              </CardHeader>
              <CardContent>
                {monthlyTrends.length > 0 ? (
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={monthlyTrends}>
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2} />
                        <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} />
                        <Line type="monotone" dataKey="savings" stroke="#3b82f6" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    No trend data available
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* AI Assistant CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="border-0 shadow-md glass-card border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-neon-green rounded-xl flex items-center justify-center neon-glow-cyan">
                  <Bot className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1 bg-gradient-to-r from-primary to-neon-green bg-clip-text text-transparent">
                    Chat with AI Assistant
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Get personalized advice, add transactions, set budgets, and more through natural conversation.
                  </p>
                </div>
                <Button
                  onClick={() => navigate('ai-chatbot')}
                  className="bg-gradient-to-r from-primary to-neon-green hover:from-primary/80 hover:to-neon-green/80"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Chat Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle>AI-Powered Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {insights.map((insight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-muted/30 rounded-xl p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => setSelectedInsight(insight)}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 ${insight.color}`}>
                      <insight.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium mb-1">{insight.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2">
                            {insight.description}
                          </p>
                          <p className="text-sm">{insight.suggestion}</p>
                        </div>
                        <Badge 
                          variant="secondary" 
                          className={`${
                            insight.type === 'critical' ? 'bg-red-100 text-red-700' :
                            insight.type === 'warning' ? 'bg-orange-100 text-orange-700' :
                            insight.type === 'positive' ? 'bg-green-100 text-green-700' :
                            insight.type === 'opportunity' ? 'bg-blue-100 text-blue-700' :
                            'bg-purple-100 text-purple-700'
                          }`}
                        >
                          {insight.type}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Saving Tips Dialog */}
        <Dialog open={!!selectedInsight} onOpenChange={() => setSelectedInsight(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2">
                {selectedInsight && <selectedInsight.icon className={`w-5 h-5 ${selectedInsight.color}`} />}
                <span>Detailed Insight</span>
              </DialogTitle>
            </DialogHeader>
            {selectedInsight && (
              <div className="space-y-4">
                <h4 className="font-medium">{selectedInsight.title}</h4>
                <p className="text-muted-foreground">{selectedInsight.description}</p>
                <div className="bg-muted/30 rounded-lg p-4">
                  <h5 className="font-medium mb-2">💡 Recommendation</h5>
                  <p className="text-sm">{selectedInsight.suggestion}</p>
                </div>
                <Button 
                  onClick={() => setSelectedInsight(null)}
                  className="w-full rounded-xl"
                >
                  Got it!
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}