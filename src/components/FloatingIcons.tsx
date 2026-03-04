// FloatingIcons.tsx
import type { FC } from "react";
import { motion } from "framer-motion";

const icons = [
  { icon: "🎓", x: "15%", y: "25%" },
  { icon: "📚", x: "65%", y: "20%" },
  { icon: "💻", x: "20%", y: "65%" },
  { icon: "📝", x: "70%", y: "60%" },
  { icon: "🖥️", x: "45%", y: "40%" },
];

const FloatingIcons: FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {icons.map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl md:text-3xl lg:text-4xl pointer-events-auto cursor-pointer"
          style={{ left: item.x, top: item.y }}
          animate={{
            y: [0, -18, 0],
            rotate: [0, 6, -6, 0],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{
            scale: 1.35,
            y: -10,
          }}
        >
          {/* Glow layer */}
          <motion.span
            className="absolute inset-0 blur-xl opacity-0"
            whileHover={{
              opacity: 0.8,
              scale: 1.6,
            }}
            transition={{ duration: 0.3 }}
            style={{ color: "#22d3ee" }}
          >
            {item.icon}
          </motion.span>

          {/* Main Icon */}
          <motion.span
            className="relative drop-shadow-[0_0_12px_rgba(34,211,238,0.6)]"
            whileHover={{
              textShadow: "0px 0px 20px rgba(34,211,238,0.9)",
            }}
          >
            {item.icon}
          </motion.span>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingIcons;