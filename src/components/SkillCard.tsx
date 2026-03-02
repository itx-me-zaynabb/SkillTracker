/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, type FC } from "react";
import { motion } from "framer-motion";

interface SkillCardProps {
  title: string;
  level: number;
  index: number;
}

const skillData: any = {
  "React.js": {
    icon: "⚛️",
    projects: ["Dashboard UI", "E-commerce Frontend", "Portfolio SPA"],
  },
  "TypeScript": {
    icon: "🟦",
    projects: ["Type-safe APIs", "Reusable Components Library"],
  },
  "Node.js": {
    icon: "🟢",
    projects: ["REST API", "Auth System", "Socket Server"],
  },
  "MongoDB": {
    icon: "🍃",
    projects: ["User Data Modeling", "Aggregation Pipelines"],
  },
  "TailwindCSS": {
    icon: "💨",
    projects: ["Design System", "Responsive Layout Engine"],
  },
};

const SkillCard: FC<SkillCardProps> = ({ title, level, index }) => {
  const [flipped, setFlipped] = useState(false);
  const data = skillData[title];

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="w-full h-[260px] perspective-[1200px]"
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7 }}
        onClick={() => setFlipped(!flipped)}
        className="relative w-full h-full cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* FRONT */}
        <div
          className="absolute inset-0 rounded-2xl p-6 
          bg-gradient-to-br from-[#112D50] to-[#0B1E3D]
          border border-cyan-400/20 shadow-xl"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="text-5xl">{data.icon}</div>
            <div className="text-right">
              <h3 className="text-white text-xl font-bold">{title}</h3>
              <span className="text-cyan-300 text-sm">{level}%</span>
            </div>
          </div>

          <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${level}%` }}
              transition={{ duration: 1.2 }}
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
            />
          </div>

          <p className="text-xs text-cyan-300 mt-4 opacity-70">
            Click to view projects →
          </p>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 rounded-2xl p-6 
          bg-gradient-to-br from-[#0B1E3D] to-[#112D50]
          border border-cyan-400/20 shadow-xl flex flex-col justify-center"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <h4 className="text-white font-bold mb-4 text-center">
            Related Projects
          </h4>

          <ul className="space-y-2">
            {data.projects.map((project: string, i: number) => (
              <li
                key={i}
                className="text-cyan-300 text-sm border-b border-cyan-400/20 pb-1"
              >
                {project}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SkillCard;