import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Heart } from "lucide-react";

export function LoadingScreen({ onLoadComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onLoadComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [onLoadComplete]);

  return (
    <div className="min-h-full bg-gradient-to-br from-pink-200 via-rose-200 to-red-200 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Animated Background Hearts */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{
            x: Math.random() * 393,
            y: 852 + Math.random() * 100,
            rotate: Math.random() * 360,
            scale: 0.5 + Math.random() * 1,
          }}
          animate={{
            y: -100,
            rotate: [0, 360],
          }}
          transition={{
            duration: 3 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "linear",
          }}
        >
          <Heart
            className="fill-pink-300 text-pink-400 opacity-30"
            size={30 + Math.random() * 40}
          />
        </motion.div>
      ))}

      {/* Logo */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 1, bounce: 0.6 }}
        className="mb-12 relative z-10"
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 10, -10, 0],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Heart className="fill-red-500 text-red-600" size={120} />
        </motion.div>
      </motion.div>

      {/* Game Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="font-title text-6xl text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-pink-600 to-rose-600 mb-4 text-center px-6 relative z-10"
        style={{ textShadow: "4px 4px 8px rgba(220, 38, 38, 0.3)" }}
      >
        Heart Swipes
      </motion.h1>

      {/* Loading Text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="font-gaming text-purple-600 text-xl mb-12 relative z-10"
      >
        Loading...
      </motion.p>

      {/* Progress Bar */}
      <div className="w-64 h-4 bg-white/50 rounded-full overflow-hidden shadow-lg relative z-10">
        <motion.div
          className="h-full bg-gradient-to-r from-red-500 via-pink-500 to-rose-500 rounded-full relative"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        >
          {/* Animated Hearts in Progress Bar */}
          <motion.div
            className="absolute right-0 top-1/2 -translate-y-1/2"
            animate={{ x: [0, -10, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          >
            <Heart className="fill-white text-white" size={20} />
          </motion.div>
        </motion.div>
      </div>

      {/* Progress Percentage */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="font-bold-gaming text-red-600 text-2xl mt-4 relative z-10"
      >
        {progress}%
      </motion.p>

      {/* Loading Hearts Animation */}
      <div className="flex items-center gap-2 mt-8 relative z-10">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -15, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          >
            <Heart className="fill-red-400 text-red-500" size={24} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
