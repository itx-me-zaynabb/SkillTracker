import { FC } from "react";
import { motion } from "framer-motion";

interface SkillCardProps {
  title: string;
  level: number;
  index: number;
}

const skillIcons: { [key: string]: string } = {
  "React.js": "⚛️",
  "TypeScript": "🟦",
  "Node.js": "🟢",
  "MongoDB": "🍃",
  "TailwindCSS": "💨",
};

const SkillCard: FC<SkillCardProps> = ({ title, level, index }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{
        rotateX: 6,
        rotateY: -6,
        scale: 1.03,
      }}
      className="relative group perspective-[1000px]"
    >
      {/* Glow Border */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 opacity-0 group-hover:opacity-100 blur-md transition duration-500" />

      {/* Main Card */}
      <div
        className="relative rounded-2xl p-8 bg-gradient-to-br from-[#112D50] to-[#0B1E3D]
        border border-cyan-400/20 backdrop-blur-xl
        shadow-[0_20px_40px_rgba(0,0,0,0.4)]
        transition-all duration-500"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Top Section */}
        <div className="flex items-center justify-between mb-6">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-5xl"
          >
            {skillIcons[title]}
          </motion.div>

          <div className="text-right">
            <h3 className="text-white text-xl font-bold">{title}</h3>
            <span className="text-cyan-300 text-sm">
              {level}% Proficiency
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_15px_rgba(34,211,238,0.8)]"
          />
        </div>

        {/* Moving Accent Line */}
        <motion.div
          animate={{ x: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="absolute bottom-4 left-8 w-16 h-[2px] bg-cyan-400/50"
        />
      </div>
    </motion.div>
  );
};

export default SkillCard;