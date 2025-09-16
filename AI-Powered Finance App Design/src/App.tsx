import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Landing } from './components/Landing';
import { Onboarding } from './components/Onboarding';
import { Auth } from './components/Auth';
import { BankSync } from './components/BankSync';
import { Dashboard } from './components/Dashboard';
import { Transactions } from './components/Transactions';
import { AddTransaction } from './components/AddTransaction';
import { BudgetGoals } from './components/BudgetGoals';
import { AIInsights } from './components/AIInsights';
import { Profile } from './components/Profile';
import { AIChatbot } from './components/AIChatbot';
import { FloatingChatButton } from './components/FloatingChatButton';

export type Screen = 'landing' | 'onboarding' | 'auth' | 'bank-sync' | 'dashboard' | 'transactions' | 'add-transaction' | 'budget-goals' | 'ai-insights' | 'ai-chatbot' | 'profile';

export interface Transaction {
  id: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  date: string;
  notes: string;
}

export interface BudgetGoal {
  id: string;
  name: string;
  target: number;
  current: number;
  deadline: string;
}

export interface User {
  name: string;
  email: string;
  avatar?: string;
}

export interface ConnectedBank {
  id: string;
  name: string;
  logo: string;
  accountNumber: string;
  balance: number;
  lastSync: string;
}

export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  actions?: Array<{
    type: 'add_transaction' | 'set_budget' | 'view_insights' | 'sync_bank';
    data?: any;
  }>;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [user, setUser] = useState<User | null>(null);
  const [isDark, setIsDark] = useState(true); // Default to dark mode for futuristic look
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgetGoals, setBudgetGoals] = useState<BudgetGoal[]>([]);
  const [connectedBanks, setConnectedBanks] = useState<ConnectedBank[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);

  // Load data from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('finai-user');
    const savedTransactions = localStorage.getItem('finai-transactions');
    const savedBudgets = localStorage.getItem('finai-budgets');
    const savedBanks = localStorage.getItem('finai-banks');
    const savedChat = localStorage.getItem('finai-chat');
    const savedTheme = localStorage.getItem('finai-theme');

    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentScreen('dashboard');
    }
    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    }
    if (savedBudgets) {
      setBudgetGoals(JSON.parse(savedBudgets));
    }
    if (savedBanks) {
      setConnectedBanks(JSON.parse(savedBanks));
    }
    if (savedChat) {
      setChatMessages(JSON.parse(savedChat).map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp)
      })));
    }
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else {
      // Default to dark mode for futuristic look
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Save data to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('finai-user', JSON.stringify(user));
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('finai-transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finai-budgets', JSON.stringify(budgetGoals));
  }, [budgetGoals]);

  useEffect(() => {
    localStorage.setItem('finai-banks', JSON.stringify(connectedBanks));
  }, [connectedBanks]);

  useEffect(() => {
    localStorage.setItem('finai-chat', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    localStorage.setItem('finai-theme', isDark ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const navigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const addBudgetGoal = (goal: Omit<BudgetGoal, 'id' | 'current'>) => {
    const newGoal: BudgetGoal = {
      ...goal,
      id: Date.now().toString(),
      current: 0,
    };
    setBudgetGoals(prev => [...prev, newGoal]);
  };

  const updateBudgetGoal = (id: string, current: number) => {
    setBudgetGoals(prev => prev.map(goal => 
      goal.id === id ? { ...goal, current } : goal
    ));
  };

  const login = (userData: User) => {
    setUser(userData);
    navigate('bank-sync');
  };

  const connectBank = (bank: Omit<ConnectedBank, 'id' | 'lastSync'>) => {
    const newBank: ConnectedBank = {
      ...bank,
      id: Date.now().toString(),
      lastSync: new Date().toISOString(),
    };
    setConnectedBanks(prev => [...prev, newBank]);
    
    // Simulate fetching transactions from the bank
    const mockTransactions = generateMockTransactions();
    setTransactions(prev => [...mockTransactions, ...prev]);
  };

  const syncBankData = async (bankId: string) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Update last sync time
    setConnectedBanks(prev => prev.map(bank => 
      bank.id === bankId 
        ? { ...bank, lastSync: new Date().toISOString() }
        : bank
    ));
    
    // Add new mock transactions
    const newTransactions = generateMockTransactions();
    setTransactions(prev => [...newTransactions, ...prev]);
  };

  const generateMockTransactions = (): Transaction[] => {
    const mockData = [
      { category: 'Food & Dining', amount: 45.67, type: 'expense' as const, notes: 'Restaurant dinner' },
      { category: 'Transportation', amount: 12.50, type: 'expense' as const, notes: 'Uber ride' },
      { category: 'Salary', amount: 3500.00, type: 'income' as const, notes: 'Monthly salary' },
      { category: 'Shopping', amount: 89.99, type: 'expense' as const, notes: 'Online purchase' },
      { category: 'Investment', amount: 250.00, type: 'income' as const, notes: 'Dividend payment' },
    ];

    return mockData.map((item, index) => ({
      id: `bank-${Date.now()}-${index}`,
      amount: item.amount,
      category: item.category,
      type: item.type,
      date: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      notes: item.notes,
    }));
  };

  const addChatMessage = (message: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    const newMessage: ChatMessage = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date(),
    };
    setChatMessages(prev => [...prev, newMessage]);
    return newMessage;
  };

  const logout = () => {
    setUser(null);
    setTransactions([]);
    setBudgetGoals([]);
    setConnectedBanks([]);
    setChatMessages([]);
    localStorage.removeItem('finai-user');
    localStorage.removeItem('finai-transactions');
    localStorage.removeItem('finai-budgets');
    localStorage.removeItem('finai-banks');
    localStorage.removeItem('finai-chat');
    navigate('landing');
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const calculateBalance = () => {
    return transactions.reduce((acc, transaction) => {
      return transaction.type === 'income' ? acc + transaction.amount : acc - transaction.amount;
    }, 0);
  };

  const screenProps = {
    navigate,
    user,
    transactions,
    budgetGoals,
    connectedBanks,
    chatMessages,
    isDark,
    toggleTheme,
    addTransaction,
    deleteTransaction,
    addBudgetGoal,
    updateBudgetGoal,
    connectBank,
    syncBankData,
    addChatMessage,
    login,
    logout,
    balance: calculateBalance(),
  };

  const showFloatingChat = user && !['landing', 'onboarding', 'auth', 'ai-chatbot'].includes(currentScreen);

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="h-screen"
        >
          {currentScreen === 'landing' && <Landing {...screenProps} />}
          {currentScreen === 'onboarding' && <Onboarding {...screenProps} />}
          {currentScreen === 'auth' && <Auth {...screenProps} />}
          {currentScreen === 'bank-sync' && <BankSync {...screenProps} />}
          {currentScreen === 'dashboard' && <Dashboard {...screenProps} />}
          {currentScreen === 'transactions' && <Transactions {...screenProps} />}
          {currentScreen === 'add-transaction' && <AddTransaction {...screenProps} />}
          {currentScreen === 'budget-goals' && <BudgetGoals {...screenProps} />}
          {currentScreen === 'ai-insights' && <AIInsights {...screenProps} />}
          {currentScreen === 'ai-chatbot' && <AIChatbot {...screenProps} />}
          {currentScreen === 'profile' && <Profile {...screenProps} />}
        </motion.div>
      </AnimatePresence>

      {/* Floating Chat Button */}
      <FloatingChatButton
        isVisible={showFloatingChat}
        onClick={() => navigate('ai-chatbot')}
      />
    </div>
  );
}