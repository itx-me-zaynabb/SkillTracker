// FloatingIcons.tsx
import type { FC } from "react";
import { motion } from "framer-motion";

const icons = ["🎓", "📚", "💻", "📝", "🖥️"];

const FloatingIcons: FC = () => {
  return (
    <div className="absolute inset-0">
      {icons.map((icon, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 6, -6, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 5 + i,
            ease: "easeInOut",
          }}
          whileHover={{
            scale: 1.4,
            rotate: 10,
          }}
          className="absolute text-3xl cursor-pointer"
          style={{
            left: `${20 + i * 12}%`,
            top: `${25 + i * 8}%`,
          }}
        >
          {/* Glow Trail Layer */}
          <motion.span
            className="absolute inset-0 blur-xl opacity-0"
            whileHover={{
              opacity: 0.8,
              scale: 1.6,
            }}
            transition={{ duration: 0.3 }}
            style={{
              color: "#22d3ee",
            }}
          >
            {icon}
          </motion.span>

          {/* Main Icon */}
          <motion.span
            className="relative drop-shadow-lg"
            whileHover={{
              textShadow: "0px 0px 20px rgba(34,211,238,0.9)",
            }}
          >
            {icon}
          </motion.span>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingIcons;