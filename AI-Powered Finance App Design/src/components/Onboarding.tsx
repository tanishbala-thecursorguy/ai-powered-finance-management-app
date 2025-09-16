import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight, Wallet, TrendingUp, Shield, Building2, CreditCard, BarChart3, Lock, Sparkles } from 'lucide-react';

interface OnboardingProps {
  navigate: (screen: any) => void;
}

const slides = [
  {
    id: 1,
    title: "Connect your bank instantly",
    description: "Securely link your bank accounts and credit cards for automatic transaction syncing.",
    icon: Wallet,
    color: "from-primary to-neon-green",
    animation: "bank"
  },
  {
    id: 2,
    title: "AI insights to save more",
    description: "Get personalized recommendations and smart insights powered by advanced AI algorithms.",
    icon: TrendingUp,
    color: "from-neon-green to-neon-purple",
    animation: "graph"
  },
  {
    id: 3,
    title: "Secure & private",
    description: "Bank-level encryption and security protocols protect your financial data 24/7.",
    icon: Shield,
    color: "from-neon-purple to-primary",
    animation: "shield"
  }
];

export function Onboarding({ navigate }: OnboardingProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate('auth');
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToAuth = () => {
    navigate('auth');
  };

  return (
    <div className="h-screen flex flex-col relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 2, 1],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div className="flex justify-between items-center p-6 relative z-10">
        <Button
          variant="ghost"
          size="sm"
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="glass hover:neon-glow-cyan disabled:opacity-30"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={goToAuth}
          className="glass hover:neon-glow-cyan"
        >
          Skip
        </Button>
      </div>

      {/* Slide Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="text-center max-w-md"
          >
            {/* Enhanced Animated Icon */}
            <motion.div
              initial={{ scale: 0, rotateY: -180 }}
              animate={{ scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-12 flex justify-center"
            >
              <div className={`relative w-32 h-32 rounded-3xl bg-gradient-to-br ${slides[currentSlide].color} p-6 glass-card neon-glow-cyan`}>
                {slides[currentSlide].id === 1 && (
                  <motion.div className="relative w-full h-full flex items-center justify-center">
                    <Building2 className="w-12 h-12 text-white absolute" />
                    <motion.div
                      className="absolute -right-2 -top-2"
                      animate={{ 
                        x: [0, 10, 0],
                        y: [0, -5, 0]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <CreditCard className="w-6 h-6 text-white" />
                    </motion.div>
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-1 bg-white/30 rounded"
                      animate={{ scaleX: [0, 1, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                  </motion.div>
                )}
                
                {slides[currentSlide].id === 2 && (
                  <motion.div className="relative w-full h-full flex items-center justify-center">
                    <BarChart3 className="w-12 h-12 text-white" />
                    <motion.div
                      className="absolute -top-1 -right-1"
                      animate={{ 
                        scale: [1, 1.3, 1],
                        rotate: [0, 10, 0]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <Sparkles className="w-4 h-4 text-white" />
                    </motion.div>
                    <motion.div className="absolute inset-0 flex items-end justify-center space-x-1 pb-4">
                      {[...Array(4)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-1 bg-white/50 rounded"
                          animate={{ 
                            height: [8, 16 + i * 4, 8]
                          }}
                          transition={{ 
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.2
                          }}
                        />
                      ))}
                    </motion.div>
                  </motion.div>
                )}
                
                {slides[currentSlide].id === 3 && (
                  <motion.div className="relative w-full h-full flex items-center justify-center">
                    <Lock className="w-12 h-12 text-white" />
                    <motion.div
                      className="absolute inset-0 rounded-3xl border-2 border-white/30"
                      animate={{ 
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 1, 0.3]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    <motion.div
                      className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </motion.div>
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Enhanced Text Content */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2 className="mb-6 bg-gradient-to-r from-primary to-neon-green bg-clip-text text-transparent">
                {slides[currentSlide].title}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {slides[currentSlide].description}
              </p>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Enhanced Bottom Navigation */}
      <div className="p-8 relative z-10">
        {/* Progress Indicators */}
        <div className="flex justify-center space-x-3 mb-8">
          {slides.map((_, index) => (
            <motion.div
              key={index}
              className={`h-2 rounded-full transition-all duration-500 ${
                index === currentSlide 
                  ? 'w-12 bg-gradient-to-r from-primary to-neon-green neon-glow-cyan' 
                  : 'w-2 bg-muted'
              }`}
              layout
              whileHover={{ scale: 1.1 }}
            />
          ))}
        </div>

        {/* Enhanced Next Button */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            onClick={nextSlide}
            size="lg"
            className="w-full rounded-2xl py-6 bg-gradient-to-r from-primary via-neon-green to-primary hover:from-primary/80 hover:via-neon-green/80 hover:to-primary/80 text-primary-foreground neon-glow-cyan transition-all duration-500"
          >
            {currentSlide === slides.length - 1 ? (
              "Continue"
            ) : (
              <>
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </motion.div>
      </div>
    </div>
  );
}