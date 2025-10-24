import { motion } from "motion/react";
import { ArrowLeft, Heart, Star, Timer, Zap } from "lucide-react";

export function LevelsScreen({ onSelectLevel, onBack }) {
  const heartColors = [
    "from-red-400 to-pink-500",
    "from-pink-400 to-rose-500",
    "from-purple-400 to-pink-500",
    "from-blue-400 to-purple-500",
  ];

  const levels = [
    {
      level: 1,
      name: "Easy Breezy",
      description: "Perfect for beginners",
      cards: 24,
      timeLimit: 120,
      difficulty: "Easy",
      stars: 3,
      gradient: "from-green-400 to-emerald-500",
      icon: "🌟",
    },
    {
      level: 2,
      name: "Heart Racer",
      description: "Test your memory",
      cards: 24,
      timeLimit: 90,
      difficulty: "Medium",
      stars: 2,
      gradient: "from-yellow-400 to-orange-500",
      icon: "⚡",
    },
    {
      level: 3,
      name: "Love Master",
      description: "Ultimate challenge",
      cards: 24,
      timeLimit: 60,
      difficulty: "Hard",
      stars: 0,
      gradient: "from-red-500 to-rose-600",
      icon: "🔥",
    },
  ];

  return (
    <div className="min-h-full bg-gradient-to-br from-pink-100 via-rose-100 to-red-100 pt-16 pb-10 px-6 relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 relative z-10">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="p-3 rounded-2xl bg-white shadow-xl hover:shadow-pink-300/50 transition-all"
        >
          <ArrowLeft className="text-rose-600" size={24} strokeWidth={2.5} />
        </motion.button>
        <h2 className="font-title text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-600 text-3xl">
          Choose Level
        </h2>
        <div className="w-12"></div>
      </div>

      {/* Levels Grid */}
      <div className="space-y-6 max-w-sm mx-auto relative z-10">
        {levels.map((level, index) => (
          <motion.div
            key={level.level}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: index * 0.2, type: "spring", stiffness: 80 }}
          >
            <motion.button
              onClick={() => onSelectLevel(level.level)}
              whileHover={{ scale: 1.03, y: -8 }}
              whileTap={{ scale: 0.97 }}
              className={`w-full bg-gradient-to-r ${level.gradient} rounded-3xl p-6 shadow-2xl hover:shadow-pink-500/50 transition-all relative overflow-hidden`}
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                {[...Array(8)].map((_, i) => (
                  <Heart
                    key={i}
                    className="absolute fill-white text-white"
                    size={40}
                    style={{
                      left: `${(i % 4) * 25}%`,
                      top: `${Math.floor(i / 4) * 50}%`,
                      transform: `rotate(${i * 45}deg)`,
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10">
                {/* Level Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-2xl bg-white/30 backdrop-blur-sm flex items-center justify-center text-4xl">
                      {level.icon}
                    </div>
                    <div className="text-left">
                      <h3 className="font-bold-gaming text-white text-xl tracking-wide">
                        {level.name}
                      </h3>
                      <p className="text-white/80 font-gaming">
                        Level {level.level}
                      </p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Heart className="fill-white text-white" size={36} />
                  </motion.div>
                </div>

                {/* Level Info */}
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 mb-4">
                  <p className="text-white font-gaming mb-3 text-lg">
                    {level.description}
                  </p>
                  <div className="flex items-center justify-between text-white/90 font-gaming">
                    <div className="flex items-center gap-1.5">
                      <Timer size={18} />
                      <span>{level.timeLimit}s</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Heart size={18} className="fill-white" />
                      <span>{level.cards} cards</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Zap size={18} />
                      <span>{level.difficulty}</span>
                    </div>
                  </div>
                </div>

                {/* Card Preview - Heart Shaped Cards */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 mb-3">
                  <p className="text-white font-gaming text-sm mb-3 text-center">
                    Card Preview
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {[0, 1, 2, 3].map((cardIndex) => (
                      <motion.div
                        key={cardIndex}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: index * 0.2 + cardIndex * 0.1 }}
                        className="aspect-square"
                      >
                        <div
                          className={`w-full h-full bg-gradient-to-br ${heartColors[cardIndex]} rounded-lg shadow-lg flex items-center justify-center`}
                          style={{
                            clipPath:
                              "polygon(50% 100%, 100% 35%, 100% 0%, 85% 0%, 50% 30%, 15% 0%, 0% 0%, 0% 35%)",
                          }}
                        >
                          <Heart className="text-white fill-white" size={20} />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Stars */}
                <div className="flex items-center justify-center gap-2">
                  {[...Array(3)].map((_, i) => (
                    <Star
                      key={i}
                      className={`${
                        i < level.stars
                          ? "fill-yellow-300 text-yellow-400"
                          : "fill-white/20 text-white/30"
                      }`}
                      size={28}
                    />
                  ))}
                </div>
              </div>

              {/* Play Indicator */}
              <motion.div
                className="absolute top-4 right-4 bg-white rounded-full p-2"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Heart className="fill-rose-500 text-rose-600" size={20} />
              </motion.div>
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* Info Text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-8 text-center relative z-10"
      >
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 max-w-sm mx-auto shadow-lg">
          <p className="text-purple-700 font-gaming flex items-center justify-center gap-2">
            <Heart className="fill-red-500 text-red-600" size={20} />
            <span>Tap any level to see card layouts!</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
