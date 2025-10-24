import { motion } from "motion/react";
import { Heart, Play, Trophy, BookOpen, Info, X } from "lucide-react";

export function MenuScreen({
  onPlay,
  onHowToPlay,
  onLeaderboard,
  onCredits,
  onQuit,
}) {
  const menuItems = [
    {
      icon: Play,
      label: "Play",
      onClick: onPlay,
      color: "from-pink-400 to-rose-500",
    },
    {
      icon: Trophy,
      label: "Leaderboard",
      onClick: onLeaderboard,
      color: "from-purple-400 to-pink-500",
    },
    {
      icon: BookOpen,
      label: "How to Play",
      onClick: onHowToPlay,
      color: "from-blue-400 to-purple-500",
    },
    {
      icon: Info,
      label: "Credits",
      onClick: onCredits,
      color: "from-indigo-400 to-blue-500",
    },
    {
      icon: X,
      label: "Quit",
      onClick: onQuit || (() => window.close()),
      color: "from-red-400 to-rose-500",
    },
  ];

  return (
    <div className="min-h-full bg-gradient-to-br from-pink-100 via-rose-100 to-red-100 pt-16 pb-8 px-6 relative">
      {/* Header */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 1, bounce: 0.5 }}
        className="text-center mb-16 relative z-10"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Heart className="fill-red-500 text-red-600" size={64} />
          </motion.div>
        </div>
        <h1 className="font-title text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-pink-600 to-rose-600 text-5xl mb-2 tracking-wide drop-shadow-lg">
          Heart Swipes
        </h1>
        <p
          className="font-bungee text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-2xl tracking-wider"
          style={{ textShadow: "2px 2px 4px rgba(147, 51, 234, 0.3)" }}
        >
          Flip · Match · Conquer
        </p>
      </motion.div>

      {/* Menu Items */}
      <div className="space-y-5 max-w-sm mx-auto relative z-10">
        {menuItems.map((item, index) => (
          <motion.button
            key={item.label}
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
            onClick={item.onClick}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className={`w-full bg-gradient-to-r ${item.color} text-white rounded-3xl p-5 shadow-2xl hover:shadow-pink-400/50 transition-all flex items-center justify-center gap-4 group relative overflow-hidden`}
          >
            {/* Background Hearts */}
            <div className="absolute inset-0 opacity-10">
              <Heart
                className="absolute top-2 right-4 fill-white text-white"
                size={24}
              />
              <Heart
                className="absolute bottom-2 left-4 fill-white text-white"
                size={20}
              />
            </div>

            <item.icon
              className="group-hover:scale-110 transition-transform relative z-10"
              size={28}
              strokeWidth={2.5}
            />
            <span className="font-gaming text-xl relative z-10">
              {item.label}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Additional Decorative Hearts */}
      <div className="absolute top-24 left-6 z-0">
        <motion.div
          animate={{ rotate: [0, 15, -15, 0], y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Heart className="fill-pink-300 text-pink-400 opacity-30" size={32} />
        </motion.div>
      </div>
      <div className="absolute top-28 right-8 z-0">
        <motion.div
          animate={{ rotate: [0, -15, 15, 0], y: [0, 10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          <Heart
            className="fill-purple-300 text-purple-400 opacity-30"
            size={40}
          />
        </motion.div>
      </div>
      <div className="absolute bottom-28 left-10 z-0">
        <motion.div
          animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Heart className="fill-blue-300 text-blue-400 opacity-30" size={36} />
        </motion.div>
      </div>
      <div className="absolute bottom-36 right-6 z-0">
        <motion.div
          animate={{ rotate: [0, -10, 10, 0], y: [0, -15, 0] }}
          transition={{ duration: 3.5, repeat: Infinity }}
        >
          <Heart className="fill-rose-300 text-rose-400 opacity-30" size={28} />
        </motion.div>
      </div>
    </div>
  );
}
