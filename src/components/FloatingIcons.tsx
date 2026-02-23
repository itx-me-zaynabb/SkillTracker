import type { FC } from "react";
import { motion } from "framer-motion";

const icons = ["🎓", "📚", "💻", "📝", "🖥️"];

const FloatingIcons: FC = () => {
  return (
    <div className="absolute inset-0 flex flex-wrap justify-center items-center pointer-events-none">
      {icons.map((icon, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 3 + i, delay: i * 0.5 }}
          className="floating-icon"
          style={{
            left: `${10 + i * 18}%`,
            top: `${20 + i * 10}%`,
          }}
        >
          {icon}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingIcons;