import { motion } from "motion/react";
import { Heart } from "lucide-react";

export function TapToStartScreen({ onStart }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-full bg-gradient-to-br from-pink-200 via-rose-200 to-red-200 flex flex-col items-center justify-center relative overflow-hidden cursor-pointer"
      onClick={onStart}
    >
      {/* Animated Background Hearts - More hearts */}
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{
            x: Math.random() * 393,
            y: 852 + Math.random() * 200,
            rotate: Math.random() * 360,
            scale: 0.5 + Math.random() * 1.5,
          }}
          animate={{
            y: -150,
            x: Math.random() * 393,
            rotate: [0, 360, 720],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "linear",
          }}
        >
          <Heart
            className="fill-pink-300 text-pink-400 opacity-40"
            size={25 + Math.random() * 50}
          />
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Logo */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 1.5, bounce: 0.6 }}
          className="mb-8"
        >
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, 15, -15, 0],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Heart className="fill-red-500 text-red-600" size={140} />
          </motion.div>
        </motion.div>

        {/* Game Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, type: "spring" }}
          className="font-title text-7xl text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-pink-600 to-rose-600 mb-3 text-center px-8"
          style={{
            textShadow: "5px 5px 15px rgba(220, 38, 38, 0.4)",
            lineHeight: "1.2",
          }}
        >
          Heart Swipes
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="font-bold-gaming text-purple-600 text-2xl mb-16 text-center"
        >
          Flip · Match · Conquer
        </motion.p>

        {/* Tap to Start Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, type: "spring" }}
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              boxShadow: [
                "0 10px 30px rgba(236, 72, 153, 0.3)",
                "0 15px 40px rgba(236, 72, 153, 0.5)",
                "0 10px 30px rgba(236, 72, 153, 0.3)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="bg-gradient-to-r from-red-500 via-pink-500 to-rose-500 rounded-full px-12 py-5 shadow-2xl cursor-pointer relative overflow-hidden"
          >
            {/* Shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            />

            <div className="flex items-center gap-4 relative z-10">
              <Heart className="fill-white text-white" size={32} />
              <span className="font-bold-gaming text-white text-2xl">
                TAP TO START
              </span>
              <Heart className="fill-white text-white" size={32} />
            </div>
          </motion.div>
        </motion.div>

        {/* Pulsing Hearts Below */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="flex items-center gap-3 mt-12"
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -20, 0],
                scale: [1, 1.3, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.15,
              }}
            >
              <Heart className="fill-red-400 text-red-500" size={20} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom hint text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-16 text-center"
      >
        <p className="font-gaming text-purple-500 text-lg">
          Tap anywhere to begin
        </p>
      </motion.div>
    </motion.div>
  );
}
