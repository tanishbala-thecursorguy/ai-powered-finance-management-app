import { motion } from 'motion/react';
import { Bot, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';

interface FloatingChatButtonProps {
  onClick: () => void;
  isVisible: boolean;
}

export function FloatingChatButton({ onClick, isVisible }: FloatingChatButtonProps) {
  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ 
        type: "spring", 
        stiffness: 500, 
        damping: 30,
        delay: 1 
      }}
      className="fixed bottom-6 right-6 z-50"
    >
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ 
          y: [0, -8, 0],
        }}
        transition={{ 
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Button
          onClick={onClick}
          size="lg"
          className="w-16 h-16 rounded-full bg-gradient-to-br from-primary via-neon-green to-neon-purple hover:from-primary/80 hover:via-neon-green/80 hover:to-neon-purple/80 shadow-lg neon-glow-cyan relative overflow-hidden group"
        >
          {/* Animated background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-neon-purple/20 to-primary/20"
            animate={{ 
              rotate: [0, 360],
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          
          {/* Icon */}
          <motion.div
            animate={{ 
              rotate: [0, 10, -10, 0],
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative z-10"
          >
            <Bot className="w-6 h-6 text-primary-foreground" />
          </motion.div>

          {/* Notification pulse */}
          <motion.div
            className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center"
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [1, 0.7, 1]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="w-2 h-2 bg-white rounded-full" />
          </motion.div>
        </Button>
        
        {/* Ripple effect */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-primary/30"
          animate={{ 
            scale: [1, 2],
            opacity: [0.5, 0]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeOut"
          }}
        />
      </motion.div>
    </motion.div>
  );
}