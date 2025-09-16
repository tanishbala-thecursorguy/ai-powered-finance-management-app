import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Brain, Coins, Sparkles } from 'lucide-react';

interface LandingProps {
  navigate: (screen: any) => void;
}

export function Landing({ navigate }: LandingProps) {
  return (
    <div className="relative h-screen overflow-hidden">
      {/* Floating coins background */}
      <div className="absolute inset-0">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-8 h-8 text-primary/20"
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 50,
              rotate: 0 
            }}
            animate={{ 
              y: -50,
              rotate: 360,
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 8,
              ease: "linear"
            }}
          >
            <Coins className="w-full h-full animate-float" />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
        {/* 3D Logo Animation */}
        <motion.div
          initial={{ scale: 0, rotateY: -180, opacity: 0 }}
          animate={{ scale: 1, rotateY: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: "backOut" }}
          className="mb-8"
        >
          <motion.div
            className="relative w-32 h-32 mx-auto"
            animate={{ rotateY: [0, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-neon-green to-neon-purple rounded-3xl neon-glow-cyan">
              <div className="absolute inset-2 bg-background/10 rounded-2xl backdrop-blur-sm flex items-center justify-center">
                <div className="relative">
                  <Brain className="w-10 h-10 text-primary absolute -left-3 -top-1" />
                  <Coins className="w-10 h-10 text-neon-green absolute left-3 top-1" />
                  <Sparkles className="w-6 h-6 text-neon-purple absolute left-0 -bottom-2" />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Title with enhanced typography */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-6"
        >
          <motion.h1 
            className="text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-neon-green to-neon-purple bg-clip-text text-transparent"
            animate={{ 
              backgroundPosition: ['0%', '100%', '0%']
            }}
            transition={{ 
              duration: 5, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            FinAI
          </motion.h1>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <h2 className="text-xl font-medium text-muted-foreground mb-2">
              Smarter Money with AI
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
              Connect your bank accounts, track expenses automatically, and get AI-powered insights 
              to optimize your financial future with cutting-edge technology.
            </p>
          </motion.div>
        </motion.div>

        {/* Enhanced CTA Button */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            onClick={() => navigate('onboarding')}
            size="lg"
            className="relative bg-gradient-to-r from-primary via-neon-green to-primary hover:from-primary/80 hover:via-neon-green/80 hover:to-primary/80 text-primary-foreground px-12 py-6 rounded-2xl neon-glow-cyan transition-all duration-500 group overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-neon-purple/20 to-neon-green/20"
              animate={{ x: [-100, 200] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
            <span className="relative z-10 font-semibold">Get Started</span>
          </Button>
        </motion.div>

        {/* Floating Elements with glow effects */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-3 h-3 rounded-full ${
              i % 3 === 0 ? 'bg-primary/30 neon-glow-cyan' :
              i % 3 === 1 ? 'bg-neon-green/30 neon-glow-green' :
              'bg-neon-purple/30 neon-glow-purple'
            }`}
            style={{
              left: `${15 + (i * 15)}%`,
              top: `${20 + (i % 2) * 60}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              x: [-10, 10, -10],
              scale: [1, 1.5, 1],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 4 + (i * 0.5),
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2,
            }}
          />
        ))}

        {/* Decorative grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px'
            }}
          />
        </div>
      </div>
    </div>
  );
}