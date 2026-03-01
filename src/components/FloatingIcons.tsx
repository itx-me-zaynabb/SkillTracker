import type { FC } from "react";
import { motion } from "framer-motion";

const icons = ["🎓", "📚", "💻", "📝", "🖥️"];

const FloatingIcons: FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {icons.map((icon, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 4 + i,
            ease: "easeInOut",
          }}
          className="absolute text-3xl"
          style={{
            left: `${15 + i * 15}%`,
            top: `${20 + i * 12}%`,
            filter: `blur(${i * 0.5}px)`,
          }}
        >
          {icon}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingIcons;