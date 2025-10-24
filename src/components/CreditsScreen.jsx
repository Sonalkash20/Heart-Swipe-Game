import { motion } from "motion/react";
import { ArrowLeft, Heart, Code, Palette, Sparkles } from "lucide-react";

export function CreditsScreen({ onBack }) {
  const credits = [
    {
      icon: Code,
      title: "Development",
      name: "Built with React & TypeScript",
      color: "from-blue-400 to-cyan-500",
    },
    {
      icon: Palette,
      title: "Design",
      name: "Crafted with Tailwind CSS",
      color: "from-purple-400 to-pink-500",
    },
    {
      icon: Sparkles,
      title: "Animation",
      name: "Powered by Motion",
      color: "from-yellow-400 to-orange-500",
    },
    {
      icon: Heart,
      title: "Made with Love",
      name: "Heart Swipes Game 2025",
      color: "from-red-400 to-pink-500",
    },
  ];

  return (
    <div className="min-h-full bg-gradient-to-br from-pink-100 via-rose-100 to-red-100 pt-16 pb-8 px-6 relative">
      {/* Header */}
      <div className="flex items-center mb-8 relative z-10">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="p-3 rounded-2xl bg-white shadow-xl hover:shadow-pink-300/50 transition-shadow"
        >
          <ArrowLeft className="text-rose-600" size={24} strokeWidth={2.5} />
        </motion.button>
        <h2 className="flex-1 text-center font-title text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-600 text-3xl pr-10">
          Credits
        </h2>
      </div>

      {/* Credits List */}
      <div className="space-y-6 max-w-sm mx-auto relative z-10">
        {credits.map((credit, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: index * 0.15, type: "spring", bounce: 0.5 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className={`bg-gradient-to-br ${credit.color} rounded-3xl p-6 shadow-2xl border-2 border-white/50`}
          >
            <div className="flex items-center gap-4 mb-3">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
                className="p-3 bg-white/30 rounded-2xl backdrop-blur-sm shadow-lg"
              >
                <credit.icon
                  className="text-white"
                  size={32}
                  strokeWidth={2.5}
                />
              </motion.div>
              <h3 className="text-white font-title text-2xl">{credit.title}</h3>
            </div>
            <p className="text-white/90 ml-16 font-gaming text-lg">
              {credit.name}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Version */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-12 text-center relative z-10"
      >
        <div className="bg-white rounded-full px-8 py-4 inline-block shadow-xl border-2 border-pink-200">
          <p className="text-purple-600 font-gaming text-lg">Version 1.0.0</p>
        </div>
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8 text-center relative z-10"
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <Heart className="fill-red-500 text-red-600" size={20} />
          <p className="text-purple-500 font-gaming">
            © 2025 Heart Swipes Game
          </p>
        </div>
        <p className="text-purple-400 font-gaming text-sm">
          All rights reserved
        </p>
      </motion.div>
    </div>
  );
}
