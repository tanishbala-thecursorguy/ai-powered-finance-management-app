import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, Building2, CheckCircle, Loader2, Shield, Zap } from 'lucide-react';

interface BankSyncProps {
  navigate: (screen: any) => void;
  connectBank: (bank: any) => void;
  connectedBanks: any[];
}

const availableBanks = [
  {
    name: 'Chase Bank',
    logo: '🏛️',
    color: 'from-blue-600 to-blue-700',
    accountTypes: ['Checking', 'Savings', 'Credit Card']
  },
  {
    name: 'HSBC',
    logo: '🏦',
    color: 'from-red-600 to-red-700',
    accountTypes: ['Premier', 'Advance', 'Personal']
  },
  {
    name: 'Revolut',
    logo: '💳',
    color: 'from-purple-600 to-purple-700',
    accountTypes: ['Standard', 'Premium', 'Metal']
  },
  {
    name: 'HDFC Bank',
    logo: '🏢',
    color: 'from-orange-600 to-orange-700',
    accountTypes: ['Savings', 'Current', 'Salary']
  },
  {
    name: 'FinAI Dummy Bank',
    logo: '🤖',
    color: 'from-cyan-500 to-cyan-600',
    accountTypes: ['Demo Account', 'Test Savings']
  }
];

export function BankSync({ navigate, connectBank, connectedBanks }: BankSyncProps) {
  const [selectedBank, setSelectedBank] = useState<any>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStep, setConnectionStep] = useState(0);

  const handleBankSelection = async (bank: any) => {
    setSelectedBank(bank);
    setIsConnecting(true);
    setConnectionStep(0);

    // Simulate connection steps
    const steps = [
      'Establishing secure connection...',
      'Authenticating with bank...',
      'Fetching account data...',
      'Syncing transactions...',
      'Connection successful!'
    ];

    for (let i = 0; i < steps.length; i++) {
      setConnectionStep(i);
      await new Promise(resolve => setTimeout(resolve, 1200));
    }

    // Connect the bank
    const mockBankData = {
      name: bank.name,
      logo: bank.logo,
      accountNumber: `****${Math.floor(Math.random() * 9999).toString().padStart(4, '0')}`,
      balance: Math.floor(Math.random() * 10000) + 1000,
    };

    connectBank(mockBankData);
    setIsConnecting(false);
    
    setTimeout(() => {
      navigate('dashboard');
    }, 1500);
  };

  const connectionSteps = [
    'Establishing secure connection...',
    'Authenticating with bank...',
    'Fetching account data...',
    'Syncing transactions...',
    'Connection successful!'
  ];

  return (
    <div className="h-screen bg-background overflow-auto">
      <div className="max-w-4xl mx-auto p-6 space-y-8">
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
              onClick={() => navigate('auth')}
              className="rounded-full p-2 glass"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="bg-gradient-to-r from-primary to-neon-green bg-clip-text text-transparent">
                Connect Your Bank
              </h1>
              <p className="text-muted-foreground">
                Securely sync your accounts for real-time insights
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            onClick={() => navigate('dashboard')}
            className="glass hover:neon-glow-cyan"
          >
            Skip for now
          </Button>
        </motion.div>

        {/* Security Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="glass-card border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-neon-green rounded-xl flex items-center justify-center neon-glow-cyan">
                  <Shield className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">Bank-Level Security</h3>
                  <p className="text-sm text-muted-foreground">
                    Your data is encrypted with 256-bit SSL and never stored on our servers. 
                    We use read-only access through official banking APIs.
                  </p>
                </div>
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Verified
                </Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Connection Status */}
        {isConnecting && selectedBank && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-md flex items-center justify-center z-50"
          >
            <Card className="glass-card max-w-md w-full mx-4 neon-glow-cyan">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <div className="text-4xl mb-4">{selectedBank.logo}</div>
                  <h3 className="font-semibold mb-2">Connecting to {selectedBank.name}</h3>
                </div>
                
                <div className="space-y-4 mb-6">
                  {connectionSteps.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0.3 }}
                      animate={{ 
                        opacity: index <= connectionStep ? 1 : 0.3,
                        scale: index === connectionStep ? 1.05 : 1
                      }}
                      className="flex items-center space-x-3"
                    >
                      {index < connectionStep ? (
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      ) : index === connectionStep ? (
                        <Loader2 className="w-5 h-5 text-primary animate-spin" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-muted" />
                      )}
                      <span className={`text-sm ${index <= connectionStep ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {step}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {connectionStep === connectionSteps.length - 1 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-green-400"
                  >
                    <CheckCircle className="w-12 h-12 mx-auto mb-2" />
                    <p className="font-semibold">Successfully Connected!</p>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Bank Selection Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {availableBanks.map((bank, index) => {
            const isConnected = connectedBanks.some(cb => cb.name === bank.name);
            
            return (
              <motion.div
                key={bank.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card 
                  className={`glass-card cursor-pointer transition-all duration-300 ${
                    isConnected ? 'border-green-500/50 neon-glow-green' : 'hover:neon-glow-cyan'
                  }`}
                  onClick={() => !isConnected && !isConnecting && handleBankSelection(bank)}
                >
                  <CardContent className="p-6">
                    <div className="text-center">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${bank.color} mx-auto mb-4 flex items-center justify-center text-2xl`}>
                        {bank.logo}
                      </div>
                      
                      <h3 className="font-semibold mb-2">{bank.name}</h3>
                      
                      <div className="space-y-2 mb-4">
                        {bank.accountTypes.map((type, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {type}
                          </Badge>
                        ))}
                      </div>

                      {isConnected ? (
                        <div className="flex items-center justify-center space-x-2 text-green-400">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm font-medium">Connected</span>
                        </div>
                      ) : (
                        <Button 
                          className="w-full bg-gradient-to-r from-primary to-neon-green hover:from-primary/80 hover:to-neon-green/80"
                          disabled={isConnecting}
                        >
                          <Building2 className="w-4 h-4 mr-2" />
                          Connect
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Connected Banks Summary */}
        {connectedBanks.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold flex items-center space-x-2">
                    <Zap className="w-5 h-5 text-primary" />
                    <span>Connected Accounts</span>
                  </h3>
                  <Badge className="bg-primary/20 text-primary border-primary/30">
                    {connectedBanks.length} Active
                  </Badge>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {connectedBanks.map((bank, index) => (
                    <motion.div
                      key={bank.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center space-x-3 p-3 rounded-xl bg-muted/20"
                    >
                      <div className="text-xl">{bank.logo}</div>
                      <div className="flex-1">
                        <p className="font-medium">{bank.name}</p>
                        <p className="text-sm text-muted-foreground">{bank.accountNumber}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-primary">${bank.balance.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">
                          Synced {new Date(bank.lastSync).toLocaleDateString()}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Continue Button */}
        {connectedBanks.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-center"
          >
            <Button
              onClick={() => navigate('dashboard')}
              size="lg"
              className="bg-gradient-to-r from-primary to-neon-green hover:from-primary/80 hover:to-neon-green/80 px-8 py-6 rounded-2xl neon-glow-cyan"
            >
              Continue to Dashboard
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}