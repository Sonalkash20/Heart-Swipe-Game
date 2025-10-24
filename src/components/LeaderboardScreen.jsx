import { motion } from "motion/react";
import { ArrowLeft, Trophy, Medal, Award, Heart } from "lucide-react";

export function LeaderboardScreen({ onBack }) {
  const leaderboardData = [
    {
      rank: 1,
      name: "Emma",
      score: 15000,
      icon: Trophy,
      color: "text-yellow-500",
    },
    {
      rank: 2,
      name: "Liam",
      score: 12500,
      icon: Medal,
      color: "text-gray-400",
    },
    {
      rank: 3,
      name: "Olivia",
      score: 11200,
      icon: Award,
      color: "text-orange-600",
    },
    { rank: 4, name: "Noah", score: 9800, icon: null, color: "text-blue-500" },
    {
      rank: 5,
      name: "Sophia",
      score: 8500,
      icon: null,
      color: "text-purple-500",
    },
    {
      rank: 6,
      name: "Mason",
      score: 7200,
      icon: null,
      color: "text-indigo-500",
    },
    { rank: 7, name: "Ava", score: 6500, icon: null, color: "text-pink-500" },
    { rank: 8, name: "Lucas", score: 5800, icon: null, color: "text-rose-500" },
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
          Leaderboard
        </h2>
      </div>

      {/* Top 3 Podium */}
      <div className="flex items-end justify-center gap-4 mb-10 relative z-10">
        {/* 2nd Place */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, type: "spring" }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: [0, -5, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 flex items-center justify-center mb-2 mx-auto shadow-2xl border-4 border-white"
          >
            <Medal className="text-white" size={32} />
          </motion.div>
          <div className="bg-gradient-to-br from-gray-300 to-gray-400 rounded-t-3xl p-3 w-24 shadow-xl">
            <p className="text-white font-gaming">{leaderboardData[1].name}</p>
            <p className="text-white text-xs font-gaming">
              {leaderboardData[1].score}
            </p>
            <div className="bg-white/30 rounded-xl py-4 mt-2">
              <span className="text-white font-title text-xl">2</span>
            </div>
          </div>
        </motion.div>

        {/* 1st Place */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0, type: "spring" }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-600 flex items-center justify-center mb-2 mx-auto shadow-2xl border-4 border-white"
          >
            <Trophy className="text-white fill-white" size={40} />
          </motion.div>
          <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-t-3xl p-3 w-28 shadow-2xl">
            <p className="text-white font-gaming text-lg">
              {leaderboardData[0].name}
            </p>
            <p className="text-white font-gaming">{leaderboardData[0].score}</p>
            <div className="bg-white/30 rounded-xl py-6 mt-2">
              <span className="text-white font-title text-2xl">1</span>
            </div>
          </div>
        </motion.div>

        {/* 3rd Place */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-300 to-orange-600 flex items-center justify-center mb-2 mx-auto shadow-2xl border-4 border-white"
          >
            <Award className="text-white" size={32} />
          </motion.div>
          <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-t-3xl p-3 w-24 shadow-xl">
            <p className="text-white font-gaming">{leaderboardData[2].name}</p>
            <p className="text-white text-xs font-gaming">
              {leaderboardData[2].score}
            </p>
            <div className="bg-white/30 rounded-xl py-3 mt-2">
              <span className="text-white font-title text-xl">3</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Rest of leaderboard */}
      <div className="space-y-3 max-w-sm mx-auto relative z-10">
        {leaderboardData.slice(3).map((player, index) => (
          <motion.div
            key={player.rank}
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
            className="bg-white/90 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-shadow flex items-center gap-4 border-2 border-pink-100"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-200 to-pink-200 flex items-center justify-center shadow-md">
              <span className="text-purple-700 font-title text-xl">
                {player.rank}
              </span>
            </div>
            <div className="flex-1">
              <p className="text-gray-800 font-gaming text-lg">{player.name}</p>
            </div>
            <div className="flex items-center gap-1">
              <Heart className={`${player.color} fill-current`} size={16} />
              <p className={`${player.color} font-gaming`}>
                {player.score.toLocaleString()}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
