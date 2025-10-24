import { motion } from "motion/react";
import { ArrowLeft, Heart, Zap, Brain, Trophy } from "lucide-react";

export function HowToPlayScreen({ onBack }) {
  const steps = [
    {
      icon: Heart,
      title: "Match Hearts",
      description:
        "Flip heart-shaped cards to find matching pairs. Remember their positions!",
      color: "text-red-500",
      bgColor: "from-red-100 to-pink-100",
    },
    {
      icon: Zap,
      title: "Quick Action",
      description:
        "When you match a pair, a math challenge appears instantly. Be ready!",
      color: "text-yellow-500",
      bgColor: "from-yellow-100 to-orange-100",
    },
    {
      icon: Brain,
      title: "Solve Math",
      description:
        "Complete the math equation by selecting the correct number. Each correct answer adds bonus points!",
      color: "text-purple-500",
      bgColor: "from-purple-100 to-pink-100",
    },
    {
      icon: Trophy,
      title: "Score High",
      description:
        "Faster matches and correct math answers = higher score. Compete on the leaderboard!",
      color: "text-green-500",
      bgColor: "from-green-100 to-emerald-100",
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
          How to Play
        </h2>
      </div>

      {/* Instructions */}
      <div className="space-y-5 max-w-sm mx-auto relative z-10">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ y: 50, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.15, type: "spring" }}
            className={`bg-gradient-to-r ${step.bgColor} rounded-3xl p-5 shadow-xl border-2 border-white/50`}
          >
            <div className="flex items-start gap-4">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
                className={`p-3 rounded-2xl bg-white shadow-lg ${step.color}`}
              >
                <step.icon size={32} strokeWidth={2.5} />
              </motion.div>
              <div className="flex-1">
                <h3 className={`font-gaming ${step.color} mb-2 text-xl`}>
                  {step.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Game Rules */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 max-w-sm mx-auto bg-white rounded-3xl p-6 shadow-xl border-2 border-pink-200 relative z-10"
      >
        <div className="flex items-center justify-center gap-2 mb-4">
          <Heart className="fill-rose-500 text-rose-600" size={28} />
          <h3 className="font-title text-rose-600 text-2xl">Game Rules</h3>
        </div>
        <ul className="space-y-3 font-gaming">
          <li className="flex items-start gap-3">
            <span className="text-rose-500 text-xl">♥</span>
            <span className="text-gray-700">
              Total of 24 heart cards (12 pairs) to match
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-rose-500 text-xl">♥</span>
            <span className="text-gray-700">
              3 levels with different time limits
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-rose-500 text-xl">♥</span>
            <span className="text-gray-700">
              Math bonus: +500 points per correct answer
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-rose-500 text-xl">♥</span>
            <span className="text-gray-700">
              Use hints wisely - only 3 per game!
            </span>
          </li>
        </ul>
      </motion.div>

      {/* Tips */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 max-w-sm mx-auto text-center relative z-10"
      >
        <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-4 border-2 border-yellow-300 shadow-lg">
          <p className="text-orange-800 font-gaming flex items-center justify-center gap-2">
            <span className="text-2xl">💡</span>
            <span>
              Pro Tip: Focus on remembering card positions for faster matches!
            </span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
