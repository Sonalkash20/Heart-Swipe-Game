import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Trophy } from "lucide-react";

export function MathGame({
  onComplete,
  onQuit,
  currentScore,
  timeLeft: initialTime,
}) {
  const [grid, setGrid] = useState([]);
  const [selectedCell, setSelectedCell] = useState(null);
  const [score, setScore] = useState(currentScore);
  const [timer, setTimer] = useState(initialTime > 0 ? initialTime : 70);
  const [solvedCount, setSolvedCount] = useState(0);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  // Mock leaderboard data
  const leaderboardData = [
    { rank: 1, player: "Shashira", score: 25000 },
    { rank: 2, player: "Mineth", score: 22000 },
    { rank: 3, player: "Oluja", score: 20000 },
    { rank: 4, player: "Shehan", score: 18000 },
  ];

  useEffect(() => {
    generateMathGrid();
  }, []);

  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) return 0;
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const generateMathGrid = () => {
    const newGrid = [];

    newGrid.push([
      { value: "2", type: "number" },
      { value: "9", type: "number" },
      { value: "1", type: "number" },
      { value: "+", type: "operator" },
      { value: "1", type: "number" },
      { value: "3", type: "number" },
      { value: "5", type: "number" },
      { value: "=", type: "operator" },
      { value: "4", type: "number" },
      { value: "2", type: "number" },
      { value: "❤", type: "heart", answer: 6 },
    ]);

    newGrid.push([
      { value: "+", type: "operator" },
      { value: "", type: "empty" },
      { value: "-", type: "operator" },
      { value: "", type: "empty" },
      { value: "", type: "empty" },
      { value: "", type: "empty" },
      { value: "", type: "empty" },
      { value: "=", type: "operator" },
      { value: "+", type: "operator" },
      { value: "", type: "empty" },
      { value: "", type: "empty" },
    ]);

    newGrid.push([
      { value: "5", type: "number" },
      { value: "4", type: "number" },
      { value: "❤", type: "heart", answer: 7 },
      { value: "-", type: "operator" },
      { value: "0", type: "number" },
      { value: "7", type: "number" },
      { value: "1", type: "number" },
      { value: "=", type: "operator" },
      { value: "4", type: "number" },
      { value: "7", type: "number" },
      { value: "5", type: "number" },
    ]);

    newGrid.push([
      { value: "=", type: "operator" },
      { value: "", type: "empty" },
      { value: "=", type: "operator" },
      { value: "", type: "empty" },
      { value: "", type: "empty" },
      { value: "", type: "empty" },
      { value: "", type: "empty" },
      { value: "=", type: "operator" },
      { value: "", type: "empty" },
      { value: "", type: "empty" },
      { value: "", type: "empty" },
    ]);

    newGrid.push([
      { value: "8", type: "number" },
      { value: "3", type: "number" },
      { value: "7", type: "number" },
      { value: "+", type: "operator" },
      { value: "❤", type: "heart", answer: 5 },
      { value: "6", type: "number" },
      { value: "4", type: "number" },
      { value: "=", type: "operator" },
      { value: "9", type: "number" },
      { value: "0", type: "number" },
      { value: "1", type: "number" },
    ]);

    setGrid(newGrid);
  };

  const handleNumberSelect = (num) => {
    if (!selectedCell) return;

    const { row, col } = selectedCell;
    const cell = grid[row][col];

    if (cell.type === "heart" && cell.answer === num) {
      const newScore = score + 500;
      setScore(newScore);

      const newGrid = [...grid];
      newGrid[row][col] = { value: num.toString(), type: "number" };
      setGrid(newGrid);
      setSelectedCell(null);

      setSolvedCount((prev) => {
        const newCount = prev + 1;
        if (newCount >= 3) {
          setTimeout(() => {
            onComplete(newScore);
          }, 1000);
        }
        return newCount;
      });
    }
  };

  const handleCellClick = (row, col) => {
    const cell = grid[row]?.[col];
    if (cell && cell.type === "heart") {
      setSelectedCell({ row, col });
    }
  };

  const formatTime = (seconds) => `${seconds} seconds`;

  const LeaderboardModal = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={() => setShowLeaderboard(false)}
    >
      <motion.div
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl shadow-2xl p-6 max-w-sm w-full border-4 border-purple-300"
      >
        <div className="flex items-center justify-center gap-3 mb-6">
          <Trophy className="text-red-600 fill-red-500" size={40} />
          <h2 className="font-title text-red-600 text-3xl italic">
            Leaderboard
          </h2>
        </div>

        <div className="bg-white rounded-2xl overflow-hidden shadow-lg border-2 border-purple-200">
          <div className="bg-gradient-to-r from-yellow-400 to-amber-500 grid grid-cols-3 gap-2 px-4 py-3">
            <div className="font-bold-gaming text-blue-700 text-center">
              Rank
            </div>
            <div className="font-bold-gaming text-blue-700 text-center">
              Player
            </div>
            <div className="font-bold-gaming text-blue-700 text-center">
              Score
            </div>
          </div>
          {leaderboardData.map((entry, index) => (
            <div
              key={entry.rank}
              className={`grid grid-cols-3 gap-2 px-4 py-3 border-b border-purple-100 last:border-b-0 ${
                index % 2 === 0 ? "bg-purple-50/30" : "bg-white"
              }`}
            >
              <div className="font-bold-gaming text-blue-600 text-center text-xl">
                {entry.rank}
              </div>
              <div className="font-gaming text-blue-700 text-center">
                {entry.player}
              </div>
              <div className="font-bold-gaming text-blue-600 text-center text-xl">
                {entry.score.toLocaleString()}
              </div>
            </div>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowLeaderboard(false)}
          className="mt-6 w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-gaming py-3 rounded-2xl shadow-lg"
        >
          Home
        </motion.button>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="min-h-full bg-gradient-to-br from-purple-200 via-pink-200 to-rose-200 flex flex-col relative overflow-hidden">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`bg-heart-${i}`}
          className="absolute pointer-events-none"
          initial={{
            x: Math.random() * 393,
            y: 852,
            rotate: Math.random() * 360,
            scale: 0.3 + Math.random() * 0.7,
          }}
          animate={{
            y: -100,
            x: Math.random() * 393,
            rotate: [0, 360],
          }}
          transition={{
            duration: 6 + Math.random() * 6,
            repeat: Infinity,
            delay: Math.random() * 4,
            ease: "linear",
          }}
        >
          <Heart
            className="fill-pink-300 text-pink-400 opacity-20"
            size={20 + Math.random() * 40}
          />
        </motion.div>
      ))}

      <AnimatePresence>
        {showLeaderboard && <LeaderboardModal />}
      </AnimatePresence>

      {/* Header */}
      <div className="pt-12 bg-gradient-to-r from-purple-400 to-pink-400 px-3 py-2.5 flex items-center justify-between shadow-lg relative z-10">
        <button
          onClick={onQuit}
          className="text-white font-gaming text-xs hover:scale-110 transition-transform"
        >
          Skip
        </button>
        <button
          onClick={() => setShowLeaderboard(true)}
          className="text-white font-gaming text-xs hover:scale-110 transition-transform"
        >
          Leaderboard
        </button>
        <button className="text-white font-gaming text-xs hover:scale-110 transition-transform">
          Achievements
        </button>
        <button className="text-white font-gaming text-xs hover:scale-110 transition-transform">
          Credits
        </button>
        <button
          onClick={onQuit}
          className="text-white font-gaming text-xs hover:scale-110 transition-transform"
        >
          Quit
        </button>
      </div>

      {/* Game Info */}
      <div className="bg-gradient-to-r from-purple-300 to-pink-300 px-4 py-2.5 text-center shadow-md relative z-10">
        <div className="flex items-center justify-center gap-6 mb-0.5">
          <p className="font-bold-gaming text-gray-800 text-xs">
            Time Left: <span className="text-red-600">{formatTime(timer)}</span>
          </p>
          <p className="font-bold-gaming text-gray-800 text-xs">
            Score: <span className="text-purple-700">{score}</span>
          </p>
        </div>
        <p className="font-gaming text-purple-700 text-[10px]">
          {solvedCount === 0
            ? "Hurry up, the game started!"
            : `${solvedCount}/3 hearts solved!`}
        </p>
      </div>

      {/* Game Board */}
      <div className="flex-1 flex flex-col items-center justify-center px-3 py-4 relative z-10">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-2xl shadow-2xl p-3 w-full max-w-sm mx-auto border-2 border-purple-200"
        >
          <div className="mb-3">
            <table className="w-full border-collapse">
              <tbody>
                {grid.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, colIndex) => (
                      <td key={`${rowIndex}-${colIndex}`} className="p-0.5">
                        <motion.button
                          onClick={() => handleCellClick(rowIndex, colIndex)}
                          whileHover={
                            cell.type === "heart" ? { scale: 1.08 } : {}
                          }
                          whileTap={
                            cell.type === "heart" ? { scale: 0.92 } : {}
                          }
                          className={`w-full aspect-square rounded-md flex items-center justify-center font-bold text-base border transition-all ${
                            cell.type === "number"
                              ? "bg-white border-gray-300 text-blue-700 shadow-sm"
                              : cell.type === "operator"
                              ? "bg-white border-gray-300 text-red-600 shadow-sm"
                              : cell.type === "heart"
                              ? `bg-gradient-to-br from-yellow-300 to-yellow-400 border-2 border-yellow-500 ${
                                  selectedCell?.row === rowIndex &&
                                  selectedCell?.col === colIndex
                                    ? "ring-2 ring-pink-400 scale-105 shadow-lg"
                                    : "shadow-md"
                                } cursor-pointer`
                              : "bg-white border-gray-200 text-transparent"
                          }`}
                          style={{
                            minWidth: "1.85rem",
                            minHeight: "1.85rem",
                            fontSize:
                              cell.type === "heart" ? "0.75rem" : "0.95rem",
                          }}
                          disabled={cell.type !== "heart"}
                        >
                          {cell.type === "heart" ? (
                            <Heart
                              className="fill-yellow-600 text-yellow-700"
                              size={14}
                            />
                          ) : (
                            cell.value
                          )}
                        </motion.button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Number Selector */}
          <motion.div
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-1 bg-gradient-to-r from-cyan-300 to-blue-300 rounded-xl p-2.5 shadow-inner border-2 border-cyan-400"
          >
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <motion.button
                key={num}
                onClick={() => handleNumberSelect(num)}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.88 }}
                className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 rounded-lg font-bold text-white shadow-md border border-cyan-200 transition-all flex items-center justify-center"
                style={{ fontSize: "0.95rem" }}
              >
                {num}
              </motion.button>
            ))}
          </motion.div>

          {selectedCell && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center mt-2.5 font-gaming text-purple-600 text-[11px] flex items-center justify-center gap-1.5"
            >
              <Heart className="fill-pink-500 text-pink-600" size={13} />
              <span>Select a number for the heart!</span>
              <Heart className="fill-pink-500 text-pink-600" size={13} />
            </motion.p>
          )}
        </motion.div>
      </div>

      {/* Footer */}
      <div className="bg-white/95 backdrop-blur-sm mx-3 mb-3 rounded-2xl shadow-xl px-3 py-2.5 relative z-10">
        <motion.button
          onClick={onQuit}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="w-full bg-gradient-to-r from-purple-400 to-pink-500 text-white rounded-xl py-2.5 shadow-lg hover:shadow-purple-300/50 flex items-center justify-center gap-2 font-gaming text-sm"
        >
          <span>Main Menu</span>
        </motion.button>
      </div>
    </div>
  );
}
