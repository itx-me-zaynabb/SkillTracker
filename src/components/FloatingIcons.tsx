// FloatingIcons.tsx
import type { FC } from "react";
import { motion } from "framer-motion";

const icons = [
  { icon: "🎓", delay: 0 },
  { icon: "📚", delay: 1 },
  { icon: "💻", delay: 2 },
  { icon: "📝", delay: 3 },
  { icon: "🖥️", delay: 4 },
];

const FloatingIcons: FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {icons.map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-3xl md:text-4xl"
          style={{
            left: `${15 + i * 15}%`,
            top: `${30 + (i % 2 === 0 ? 10 : -5)}%`,
          }}
          animate={{
            y: [0, -25, 0],
            rotate: [0, 8, -8, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 6 + i,
            ease: "easeInOut",
            delay: item.delay,
          }}
          whileHover={{
            scale: 1.4,
            rotate: 12,
          }}
        >
          {/* Glow Pulse */}
          <motion.span
            className="absolute inset-0 blur-2xl opacity-40"
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              repeat: Infinity,
              duration: 3 + i,
            }}
            style={{
              color: "#22d3ee",
            }}
          >
            {item.icon}
          </motion.span>

          {/* Main Icon */}
          <span className="relative drop-shadow-[0_0_15px_rgba(34,211,238,0.7)]">
            {item.icon}
          </span>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingIcons;