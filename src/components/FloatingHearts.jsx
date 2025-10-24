import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Heart } from "lucide-react";

export function FloatingHearts() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: 5 + Math.random() * 90,
      delay: Math.random() * 8,
      duration: 7 + Math.random() * 12,
      size: 16 + Math.random() * 36,
      rotation: -50 + Math.random() * 100,
      opacity: 0.08 + Math.random() * 0.22,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute"
          style={{
            left: `${heart.left}%`,
            top: "100%",
          }}
          animate={{
            y: [0, -920],
            x: [
              0,
              Math.sin(heart.id * 0.5) * 100,
              Math.cos(heart.id * 0.3) * 80,
            ],
            rotate: [heart.rotation, heart.rotation + 360],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Heart
            size={heart.size}
            className="fill-pink-400 text-pink-500"
            style={{ opacity: heart.opacity }}
          />
        </motion.div>
      ))}
    </div>
  );
}
