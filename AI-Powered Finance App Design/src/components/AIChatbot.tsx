import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { 
  ArrowLeft, Send, Bot, User, TrendingUp, DollarSign, 
  PiggyBank, CreditCard, Target, Zap, Sparkles, 
  MessageCircle, Plus, BarChart3, RefreshCw, Calendar
} from 'lucide-react';

interface AIChatbotProps {
  navigate: (screen: any) => void;
  user: any;
  transactions: any[];
  budgetGoals: any[];
  connectedBanks: any[];
  chatMessages: any[];
  balance: number;
  addTransaction: (transaction: any) => void;
  addBudgetGoal: (goal: any) => void;
  syncBankData: (bankId: string) => Promise<void>;
  addChatMessage: (message: any) => any;
}

interface QuickAction {
  id: string;
  label: string;
  icon: any;
  color: string;
  action: () => void;
}

export function AIChatbot({ 
  navigate, 
  user, 
  transactions, 
  budgetGoals, 
  connectedBanks, 
  chatMessages, 
  balance,
  addTransaction,
  addBudgetGoal,
  syncBankData,
  addChatMessage 
}: AIChatbotProps) {
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [chatMessages]);

  // Auto-focus input
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Initialize with welcome message if no chat history
  useEffect(() => {
    if (chatMessages.length === 0) {
      setTimeout(() => {
        addChatMessage({
          content: `Hello ${user?.name || 'there'}! 👋 I'm your AI financial assistant. I can help you manage your money, track expenses, set budgets, analyze spending patterns, and much more. What would you like to do today?`,
          sender: 'ai'
        });
      }, 1000);
    }
  }, []);

  const quickActions: QuickAction[] = [
    {
      id: 'add-expense',
      label: 'Add Expense',
      icon: DollarSign,
      color: 'from-red-500 to-red-600',
      action: () => handleQuickMessage("I want to add a new expense")
    },
    {
      id: 'add-income',
      label: 'Add Income',
      icon: TrendingUp,
      color: 'from-green-500 to-green-600',
      action: () => handleQuickMessage("I want to add income")
    },
    {
      id: 'set-budget',
      label: 'Set Budget',
      icon: Target,
      color: 'from-blue-500 to-blue-600',
      action: () => handleQuickMessage("Help me set a new budget goal")
    },
    {
      id: 'analyze-spending',
      label: 'Analyze Spending',
      icon: BarChart3,
      color: 'from-purple-500 to-purple-600',
      action: () => handleQuickMessage("Analyze my spending patterns")
    },
    {
      id: 'sync-banks',
      label: 'Sync Banks',
      icon: RefreshCw,
      color: 'from-cyan-500 to-cyan-600',
      action: () => handleQuickMessage("Sync my bank accounts")
    },
    {
      id: 'financial-advice',
      label: 'Get Advice',
      icon: Sparkles,
      color: 'from-yellow-500 to-yellow-600',
      action: () => handleQuickMessage("Give me financial advice")
    }
  ];

  const handleQuickMessage = (message: string) => {
    setInputValue(message);
    setTimeout(() => handleSendMessage(message), 100);
  };

  const handleSendMessage = async (messageContent?: string) => {
    const content = messageContent || inputValue.trim();
    if (!content) return;

    // Add user message
    addChatMessage({
      content,
      sender: 'user'
    });

    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1500));

    // Generate AI response
    const response = await generateAIResponse(content);
    setIsTyping(false);

    // Add AI response
    addChatMessage({
      content: response.content,
      sender: 'ai',
      actions: response.actions
    });

    // Execute any actions
    if (response.actions) {
      for (const action of response.actions) {
        await executeAction(action);
      }
    }
  };

  const generateAIResponse = async (userMessage: string): Promise<{content: string, actions?: any[]}> => {
    const message = userMessage.toLowerCase();

    // Add expense
    if (message.includes('add') && (message.includes('expense') || message.includes('spend'))) {
      return {
        content: "I'll help you add an expense! What did you spend money on? Please tell me the amount, category, and what it was for.",
        actions: [{
          type: 'add_transaction',
          data: { type: 'expense' }
        }]
      };
    }

    // Add income
    if (message.includes('add') && message.includes('income')) {
      return {
        content: "Great! Let's add some income. What type of income is this and how much did you receive?",
        actions: [{
          type: 'add_transaction',
          data: { type: 'income' }
        }]
      };
    }

    // Set budget
    if (message.includes('budget') && (message.includes('set') || message.includes('create'))) {
      return {
        content: "I'll help you set up a budget goal! What would you like to budget for? For example: 'Save $500 for vacation' or 'Limit food spending to $400 this month'.",
        actions: [{
          type: 'set_budget'
        }]
      };
    }

    // Analyze spending
    if (message.includes('analyz') || message.includes('spending') || message.includes('pattern')) {
      const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
      const categories = transactions.filter(t => t.type === 'expense').reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {} as Record<string, number>);
      
      const topCategory = Object.entries(categories).sort(([,a], [,b]) => b - a)[0];

      return {
        content: `📊 Here's your spending analysis:\n\n💰 Total spent: $${totalExpenses.toFixed(2)}\n🎯 Top category: ${topCategory?.[0] || 'None'} ($${topCategory?.[1]?.toFixed(2) || '0'})\n📈 You have ${transactions.length} transactions recorded\n\nWould you like me to show you detailed insights or help you optimize your spending?`,
        actions: [{
          type: 'view_insights'
        }]
      };
    }

    // Sync banks
    if (message.includes('sync') && message.includes('bank')) {
      if (connectedBanks.length === 0) {
        return {
          content: "You don't have any banks connected yet. Would you like me to help you connect your bank accounts for automatic transaction syncing?",
          actions: [{
            type: 'connect_bank'
          }]
        };
      }

      return {
        content: `🔄 I'll sync your ${connectedBanks.length} connected bank account(s). This may take a moment...`,
        actions: connectedBanks.map(bank => ({
          type: 'sync_bank',
          data: { bankId: bank.id }
        }))
      };
    }

    // Financial advice
    if (message.includes('advice') || message.includes('tip') || message.includes('help')) {
      const expenseTotal = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
      const incomeTotal = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
      const savingsRate = incomeTotal > 0 ? ((incomeTotal - expenseTotal) / incomeTotal) * 100 : 0;

      let advice = "💡 Here are some personalized tips:\n\n";
      
      if (savingsRate < 10) {
        advice += "🎯 Try to save at least 10-20% of your income\n";
      } else if (savingsRate > 20) {
        advice += "🌟 Great job! You're saving " + savingsRate.toFixed(1) + "% of your income\n";
      }

      if (balance < 0) {
        advice += "⚠️ Consider reducing expenses to improve cash flow\n";
      }

      advice += "📱 Track all expenses to identify spending patterns\n";
      advice += "🎯 Set specific budget goals for each category\n";
      advice += "🔄 Review your spending weekly to stay on track";

      return { content: advice };
    }

    // Balance inquiry
    if (message.includes('balance') || message.includes('money')) {
      return {
        content: `💰 Your current balance is $${balance.toFixed(2)}\n\n${balance > 0 ? '✅ You\'re in the green!' : '⚠️ Consider reviewing your expenses'}\n\nWould you like me to break down your income vs expenses?`
      };
    }

    // Default response
    const responses = [
      "I can help you with managing your finances! Try asking me to:\n• Add expenses or income\n• Set budget goals\n• Analyze your spending\n• Sync bank accounts\n• Get financial advice",
      "What would you like to do with your money today? I can help track expenses, set budgets, or give you insights about your spending habits.",
      "I'm here to make managing your finances easier! Ask me about your balance, spending patterns, or let me help you add transactions.",
    ];

    return {
      content: responses[Math.floor(Math.random() * responses.length)]
    };
  };

  const executeAction = async (action: any) => {
    switch (action.type) {
      case 'view_insights':
        setTimeout(() => navigate('ai-insights'), 2000);
        break;
      case 'connect_bank':
        setTimeout(() => navigate('bank-sync'), 2000);
        break;
      case 'sync_bank':
        if (action.data?.bankId) {
          await syncBankData(action.data.bankId);
        }
        break;
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between p-6 border-b border-border/50 glass-card"
      >
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('dashboard')}
            className="rounded-full p-2 glass hover:neon-glow-cyan"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-neon-green flex items-center justify-center neon-glow-cyan">
              <Bot className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="bg-gradient-to-r from-primary to-neon-green bg-clip-text text-transparent">
                AI Assistant
              </h1>
              <p className="text-sm text-muted-foreground">
                {isTyping ? 'Thinking...' : 'Online'}
              </p>
            </div>
          </div>
        </div>
        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2" />
          Active
        </Badge>
      </motion.div>

      {/* Chat Messages */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <ScrollArea className="flex-1 p-6" ref={scrollAreaRef}>
          <div className="space-y-6">
            <AnimatePresence>
              {chatMessages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-3 max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      message.sender === 'user' 
                        ? 'bg-gradient-to-br from-primary to-neon-purple' 
                        : 'bg-gradient-to-br from-neon-green to-primary'
                    }`}>
                      {message.sender === 'user' ? (
                        <User className="w-4 h-4 text-white" />
                      ) : (
                        <Bot className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <Card className={`glass-card ${
                      message.sender === 'user' 
                        ? 'bg-primary/10 border-primary/30' 
                        : 'bg-card border-border'
                    }`}>
                      <CardContent className="p-4">
                        <p className="whitespace-pre-line">{message.content}</p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {formatTime(message.timestamp)}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-green to-primary flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <Card className="glass-card bg-card border-border">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-100" />
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-200" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            )}
          </div>
        </ScrollArea>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-4 border-t border-border/50"
        >
          <div className="flex overflow-x-auto space-x-3 pb-2">
            {quickActions.map((action) => (
              <motion.button
                key={action.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={action.action}
                className={`flex-shrink-0 flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r ${action.color} text-white text-sm font-medium hover:opacity-90 transition-opacity`}
              >
                <action.icon className="w-4 h-4" />
                <span>{action.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Input Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-6 border-t border-border/50 glass-card"
        >
          <div className="flex items-center space-x-3">
            <div className="flex-1 relative">
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask me anything about your finances..."
                className="pr-12 bg-input border-border/50 focus:border-primary focus:ring-primary rounded-2xl"
                onKeyPress={(e) => e.key === 'Enter' && !isTyping && handleSendMessage()}
                disabled={isTyping}
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <MessageCircle className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
            <Button
              onClick={() => handleSendMessage()}
              disabled={!inputValue.trim() || isTyping}
              className="rounded-xl bg-gradient-to-r from-primary to-neon-green hover:from-primary/80 hover:to-neon-green/80 neon-glow-cyan"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}