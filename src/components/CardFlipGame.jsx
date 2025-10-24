import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, RotateCcw, Home, ArrowRight, Sparkles } from "lucide-react";

export function CardFlipGame({
  level,
  onMatchComplete,
  onQuit,
  onNextLevel,
  currentScore,
}) {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [score, setScore] = useState(currentScore);
  const [timeLeft, setTimeLeft] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isGameActive, setIsGameActive] = useState(false);
  const [canFlip, setCanFlip] = useState(true);
  const [completionMessage, setCompletionMessage] = useState("");

  const levelNames = ["Easy Breezy", "Heart Racer", "Love Master"];

  const heartColorGroups = [
    { gradient: "from-red-500 to-red-700", solid: "#ef4444", name: "RED" },
    {
      gradient: "from-green-500 to-green-700",
      solid: "#22c55e",
      name: "GREEN",
    },
    { gradient: "from-blue-500 to-blue-700", solid: "#3b82f6", name: "BLUE" },
    {
      gradient: "from-yellow-500 to-yellow-700",
      solid: "#eab308",
      name: "YELLOW",
    },
  ];

  const getLevelTime = (levelNum) => {
    switch (levelNum) {
      case 1:
        return 120;
      case 2:
        return 90;
      case 3:
        return 60;
      default:
        return 120;
    }
  };

  useEffect(() => {
    initializeGame();
  }, [level]);

  const initializeGame = () => {
    const cardValues = [];

    for (let colorGroup = 0; colorGroup < 4; colorGroup++) {
      for (let pair = 0; pair < 3; pair++) {
        const uniqueValue = colorGroup * 3 + pair;
        cardValues.push({ value: uniqueValue, colorGroup });
        cardValues.push({ value: uniqueValue, colorGroup });
      }
    }

    const shuffled = cardValues
      .sort(() => Math.random() - 0.5)
      .map((card, index) => ({
        id: index,
        value: card.value,
        colorGroup: card.colorGroup,
        isFlipped: false,
        isMatched: false,
      }));

    setCards(shuffled);
    setFlippedCards([]);
    setMatchedPairs(0);
    setMoves(0);
    setTimeLeft(getLevelTime(level));
    setIsGameActive(true);
    setCanFlip(true);
    setCompletionMessage("");
  };

  useEffect(() => {
    if (!isGameActive || timeLeft === 0) {
      if (timeLeft === 0 && isGameActive) setIsGameActive(false);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsGameActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isGameActive, timeLeft]);

  useEffect(() => {
    if (flippedCards.length !== 2) return;

    setCanFlip(false);
    const [first, second] = flippedCards;
    const firstCard = cards.find((c) => c.id === first);
    const secondCard = cards.find((c) => c.id === second);

    if (firstCard?.value === secondCard?.value) {
      setScore((prev) => prev + 100);

      const matchTimeout = setTimeout(() => {
        setCards((prev) =>
          prev.map((card) =>
            card.id === first || card.id === second
              ? { ...card, isMatched: true, isFlipped: true }
              : card
          )
        );

        setFlippedCards([]);
        setMatchedPairs((prev) => {
          const newMatchedPairs = prev + 1;
          if (newMatchedPairs === 12) {
            setIsGameActive(false);
            setCompletionMessage("🎉 All Pairs Matched! 🎉");
            setTimeout(() => {
              setScore((currentScore) => {
                onMatchComplete(currentScore, timeLeft);
                return currentScore;
              });
            }, 2000);
          }
          return newMatchedPairs;
        });
        setCanFlip(true);
      }, 1000);

      return () => clearTimeout(matchTimeout);
    } else {
      const noMatchTimeout = setTimeout(() => {
        setCards((prev) =>
          prev.map((card) =>
            card.id === first || card.id === second
              ? { ...card, isFlipped: false }
              : card
          )
        );
        setFlippedCards([]);
        setCanFlip(true);
      }, 1000);

      return () => clearTimeout(noMatchTimeout);
    }
  }, [flippedCards]);

  const handleCardClick = (cardId) => {
    if (!isGameActive || !canFlip) return;

    const card = cards.find((c) => c.id === cardId);
    if (
      !card ||
      card.isFlipped ||
      card.isMatched ||
      flippedCards.includes(cardId)
    )
      return;

    if (flippedCards.length === 0) setMoves((prev) => prev + 1);

    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, isFlipped: true } : c))
    );
    setFlippedCards((prev) => [...prev, cardId]);
  };

  const handleReplay = () => initializeGame();

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-full bg-gradient-to-br from-purple-200 via-pink-200 to-rose-200 flex flex-col relative overflow-hidden">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={`game-heart-${i}`}
          className="absolute pointer-events-none"
          initial={{
            x: Math.random() * 393,
            y: 852,
            rotate: Math.random() * 360,
            scale: 0.4 + Math.random() * 0.8,
          }}
          animate={{
            y: -100,
            x: Math.random() * 393,
            rotate: [0, 360],
          }}
          transition={{
            duration: 8 + Math.random() * 8,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear",
          }}
        >
          <Heart
            className="fill-pink-300 text-pink-400 opacity-15"
            size={25 + Math.random() * 45}
          />
        </motion.div>
      ))}

      <AnimatePresence>
        {completionMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 flex items-center justify-center z-50 pointer-events-none"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="bg-white rounded-3xl px-12 py-8 shadow-2xl"
            >
              <h2 className="font-bold-gaming text-4xl text-purple-600 text-center">
                {completionMessage}
              </h2>
              <p className="font-gaming text-xl text-pink-600 text-center mt-2">
                Loading Math Game...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pt-12 px-6 pb-3 flex items-center justify-center gap-6 relative z-10">
        <button
          onClick={onQuit}
          className="text-purple-700 font-gaming text-lg hover:scale-110 transition-transform"
        >
          SKIP
        </button>
        <button className="text-purple-700 font-gaming text-lg hover:scale-110 transition-transform">
          Leaderboard
        </button>
      </div>

      <div className="bg-white/95 backdrop-blur-sm mx-4 rounded-2xl shadow-xl px-6 py-4 mb-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="text-center">
            <p className="font-gaming text-blue-600 text-sm">Level</p>
            <p className="font-bold-gaming text-blue-700 text-2xl">{level}</p>
            <p className="font-gaming text-blue-500 text-xs">
              {levelNames[level - 1]}
            </p>
          </div>
          <div className="text-center">
            <p className="font-gaming text-gray-600 text-sm">Time</p>
            <p className="font-bold-gaming text-red-600 text-2xl">
              {formatTime(timeLeft)}
            </p>
          </div>
          <div className="text-center">
            <p className="font-gaming text-green-600 text-sm">Moves</p>
            <p className="font-bold-gaming text-green-700 text-2xl">{moves}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 relative z-10">
        {cards.length === 24 ? (
          <div className="grid grid-cols-4 gap-3 w-full max-w-[340px]">
            {cards.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ scale: 0, rotateY: 180 }}
                animate={{
                  scale: card.isMatched ? 0 : 1,
                  rotateY: 0,
                  opacity: card.isMatched ? 0 : 1,
                }}
                transition={{
                  delay: card.isMatched ? 0.5 : index * 0.02,
                  duration: card.isMatched ? 0.6 : 0.5,
                  type: "spring",
                  stiffness: 200,
                }}
                className="w-full aspect-square relative"
              >
                {card.isFlipped &&
                  flippedCards.includes(card.id) &&
                  flippedCards.length === 2 &&
                  cards.find((c) => c.id === flippedCards[0])?.value ===
                    cards.find((c) => c.id === flippedCards[1])?.value && (
                    <>
                      {[...Array(12)].map((_, i) => (
                        <motion.div
                          key={`glitter-${i}`}
                          className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{
                            opacity: [0, 1, 1, 0],
                            scale: [0, 1.5, 2.5],
                            x: [0, (Math.random() - 0.5) * 150],
                            y: [0, (Math.random() - 0.5) * 150],
                            rotate: [0, Math.random() * 720],
                          }}
                          transition={{ duration: 1.2, delay: i * 0.06 }}
                        >
                          <Sparkles
                            className="text-yellow-400 fill-yellow-300"
                            size={28}
                            style={{
                              filter:
                                "drop-shadow(0 0 12px rgba(250, 204, 21, 1))",
                            }}
                          />
                        </motion.div>
                      ))}
                    </>
                  )}

                <motion.button
                  onClick={() => handleCardClick(card.id)}
                  className="w-full h-full relative"
                  whileTap={{ scale: 0.95 }}
                  style={{
                    transformStyle: "preserve-3d",
                    perspective: "1000px",
                  }}
                  disabled={card.isMatched || !isGameActive}
                >
                  <motion.div
                    className="absolute inset-0"
                    animate={{ rotateY: card.isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.4 }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <div
                      className="absolute inset-0 rounded-xl shadow-xl flex items-center justify-center"
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(0deg)",
                        clipPath:
                          "polygon(50% 100%, 100% 35%, 100% 0%, 85% 0%, 50% 30%, 15% 0%, 0% 0%, 0% 35%)",
                        background:
                          "linear-gradient(135deg, #9333ea 0%, #ec4899 100%)",
                        boxShadow: "0 8px 20px rgba(236, 72, 153, 0.4)",
                      }}
                    >
                      <Heart
                        className="text-white fill-white opacity-40"
                        size={20}
                      />
                    </div>

                    <div
                      className={`absolute inset-0 flex items-center justify-center rounded-xl shadow-2xl bg-gradient-to-br ${
                        heartColorGroups[card.colorGroup].gradient
                      }`}
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                        clipPath:
                          "polygon(50% 100%, 100% 35%, 100% 0%, 85% 0%, 50% 30%, 15% 0%, 0% 0%, 0% 35%)",
                        boxShadow: `0 10px 30px ${
                          heartColorGroups[card.colorGroup].solid
                        }80`,
                      }}
                    >
                      <Heart
                        className="text-white fill-white"
                        size={40}
                        style={{
                          filter: "drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))",
                        }}
                      />
                    </div>
                  </motion.div>
                </motion.button>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center">
            <p className="font-gaming text-purple-600">Loading cards...</p>
          </div>
        )}
      </div>

      <div className="bg-white/95 backdrop-blur-sm mx-4 mb-3 rounded-2xl shadow-xl px-4 py-4 relative z-10">
        <div className="flex items-center justify-center gap-3">
          <motion.button
            onClick={level < 3 ? onNextLevel : undefined}
            disabled={level >= 3}
            whileHover={{ scale: level < 3 ? 1.05 : 1 }}
            whileTap={{ scale: level < 3 ? 0.95 : 1 }}
            className={`flex-1 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-xl py-3 shadow-lg flex items-center justify-center gap-2 ${
              level >= 3
                ? "opacity-50 cursor-not-allowed"
                : "hover:shadow-green-300/50"
            }`}
          >
            <ArrowRight size={18} strokeWidth={2.5} />
            <span className="font-gaming text-sm">Next Level</span>
          </motion.button>

          <motion.button
            onClick={handleReplay}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 bg-gradient-to-r from-blue-400 to-cyan-500 text-white rounded-xl py-3 shadow-lg hover:shadow-blue-300/50 flex items-center justify-center gap-2"
          >
            <RotateCcw size={18} strokeWidth={2.5} />
            <span className="font-gaming text-sm">Replay</span>
          </motion.button>

          <motion.button
            onClick={onQuit}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 bg-gradient-to-r from-purple-400 to-pink-500 text-white rounded-xl py-3 shadow-lg hover:shadow-purple-300/50 flex items-center justify-center gap-2"
          >
            <Home size={18} strokeWidth={2.5} />
            <span className="font-gaming text-sm">Main Menu</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
