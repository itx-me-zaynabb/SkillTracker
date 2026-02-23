import type { FC } from "react";
import { motion } from "framer-motion";

interface SkillCardProps {
  title: string;
  level: number;
}

const skillIcons: { [key: string]: string } = {
  "React.js": "⚛️",
  "TypeScript": "🟦",
  "TailwindCSS": "💨",
  "Framer Motion": "🎬",
  "Node.js": "🟩",
  "Nest.js": "🏗️",
  "Socket.IO": "📡",
  "API Integration": "🔗",
  "MongoDB": "🍃",
};

const SkillCard: FC<SkillCardProps> = ({ title, level }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: Math.random() * 0.5 }}
      whileHover={{ scale: 1.05, boxShadow: "0 0 20px #00FFFF" }}
      className="glass-card p-6 flex flex-col items-center text-center cursor-pointer transition-shadow"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="text-5xl mb-4"
      >
        {skillIcons[title] || "💡"}
      </motion.div>

      <h3 className="text-white font-bold text-xl mb-2">{title}</h3>

      <div className="w-full bg-white/20 rounded-full h-3 mb-2 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${level}%` }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="h-3 bg-cyan-400 rounded-full"
        />
      </div>

      <span className="text-muted text-sm">{level}% Proficiency</span>
    </motion.div>
  );
};

export default SkillCard;