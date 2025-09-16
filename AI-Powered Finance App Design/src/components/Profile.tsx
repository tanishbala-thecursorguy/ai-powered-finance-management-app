import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { ArrowLeft, Moon, Sun, Download, FileText, Settings, LogOut, User, Shield, Bell, Bot, MessageCircle } from 'lucide-react';

interface ProfileProps {
  navigate: (screen: any) => void;
  user: any;
  isDark: boolean;
  toggleTheme: () => void;
  logout: () => void;
  transactions: any[];
}

export function Profile({ navigate, user, isDark, toggleTheme, logout, transactions }: ProfileProps) {
  const handleExportCSV = () => {
    const csvContent = [
      ['Date', 'Category', 'Type', 'Amount', 'Notes'],
      ...transactions.map(t => [
        t.date,
        t.category,
        t.type,
        t.amount.toString(),
        t.notes || ''
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'finai-transactions.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleExportPDF = () => {
    // Mock PDF export - in a real app, you'd use a library like jsPDF
    alert('PDF export feature would be implemented with a library like jsPDF');
  };

  const profileStats = [
    {
      label: 'Total Transactions',
      value: transactions.length.toString(),
      icon: FileText
    },
    {
      label: 'Account Age',
      value: '1 month', // Mock value
      icon: User
    },
    {
      label: 'Categories Used',
      value: new Set(transactions.map(t => t.category)).size.toString(),
      icon: Settings
    }
  ];

  return (
    <div className="h-screen bg-background overflow-auto">
      <div className="max-w-2xl mx-auto p-6 space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center space-x-4"
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('dashboard')}
            className="rounded-full p-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1>Profile & Settings</h1>
        </motion.div>

        {/* Profile Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback className="text-lg">{user?.name?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold">{user?.name}</h3>
                  <p className="text-muted-foreground">{user?.email}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <Shield className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-green-600">Verified Account</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-3 gap-4"
        >
          {profileStats.map((stat, index) => (
            <Card key={stat.label} className="border-0 shadow-md">
              <CardContent className="p-4 text-center">
                <div className="w-8 h-8 bg-primary/10 text-primary rounded-lg mx-auto mb-2 flex items-center justify-center">
                  <stat.icon className="w-4 h-4" />
                </div>
                <p className="text-lg font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Theme Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="w-5 h-5" />
                <span>Appearance</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {isDark ? (
                    <Moon className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <Sun className="w-5 h-5 text-muted-foreground" />
                  )}
                  <div>
                    <Label htmlFor="theme-toggle">Dark Mode</Label>
                    <p className="text-sm text-muted-foreground">
                      Switch between light and dark themes
                    </p>
                  </div>
                </div>
                <Switch
                  id="theme-toggle"
                  checked={isDark}
                  onCheckedChange={toggleTheme}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Export Data */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Download className="w-5 h-5" />
                <span>Export Data</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Download your transaction data for backup or analysis
              </p>
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  onClick={handleExportCSV}
                  className="flex-1 rounded-xl"
                  disabled={transactions.length === 0}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Export CSV
                </Button>
                <Button
                  variant="outline"
                  onClick={handleExportPDF}
                  className="flex-1 rounded-xl"
                  disabled={transactions.length === 0}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Export PDF
                </Button>
              </div>
              {transactions.length === 0 && (
                <p className="text-xs text-muted-foreground">
                  No transactions available to export
                </p>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* AI Assistant */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="border-0 shadow-md glass-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bot className="w-5 h-5 text-primary" />
                <span>AI Assistant</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Smart Suggestions</Label>
                  <p className="text-sm text-muted-foreground">
                    Let AI suggest ways to optimize your finances
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto-categorization</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically categorize transactions using AI
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <Label>Proactive Insights</Label>
                  <p className="text-sm text-muted-foreground">
                    Get AI insights without asking
                  </p>
                </div>
                <Switch />
              </div>
              <div className="mt-4 p-3 bg-primary/10 rounded-xl">
                <div className="flex items-center space-x-2">
                  <MessageCircle className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-primary">Chat with AI</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Ask questions about your finances, get advice, and manage your money through natural conversation.
                </p>
                <Button 
                  size="sm" 
                  className="mt-2 bg-gradient-to-r from-primary to-neon-green"
                  onClick={() => navigate('ai-chatbot')}
                >
                  Open AI Assistant
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="w-5 h-5" />
                <span>Notifications</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Budget Alerts</Label>
                  <p className="text-sm text-muted-foreground">
                    Get notified when approaching budget limits
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <Label>Weekly Reports</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive weekly spending summaries
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <Label>AI Insights</Label>
                  <p className="text-sm text-muted-foreground">
                    Get personalized saving recommendations
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Account Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle>Account</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                variant="outline"
                className="w-full justify-start rounded-xl"
                onClick={() => alert('Account management would be implemented here')}
              >
                <User className="w-4 h-4 mr-2" />
                Manage Account
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start rounded-xl"
                onClick={() => navigate('ai-chatbot')}
              >
                <Bot className="w-4 h-4 mr-2" />
                AI Assistant
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start rounded-xl"
                onClick={() => alert('Privacy settings would be implemented here')}
              >
                <Shield className="w-4 h-4 mr-2" />
                Privacy & Security
              </Button>
              <Separator />
              <Button
                variant="destructive"
                className="w-full justify-start rounded-xl"
                onClick={logout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* App Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center py-4"
        >
          <p className="text-sm text-muted-foreground">
            FinAI v1.0.0 • Made with 💜 by AI
          </p>
        </motion.div>
      </div>
    </div>
  );
}