/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/rules-of-hooks */
import { useRef, useState, type FC } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
} from "framer-motion";
import { Atom, FileCode2, Server, Database, Wind } from "lucide-react";

interface SkillCardProps {
  title: string;
  level: number;
  index: number;
}

interface SkillDataType {
  icon: any;
  projects: string[];
}

const skillData: Record<string, SkillDataType> = {
  "React.js": {
    icon: Atom,
    projects: ["Dashboard UI", "E-commerce Frontend", "Portfolio SPA"],
  },
  "TypeScript": {
    icon: FileCode2,
    projects: ["Type-safe APIs", "Reusable Components Library"],
  },
  "Node.js": {
    icon: Server,
    projects: ["REST API", "Auth System", "Socket Server"],
  },
  "MongoDB": {
    icon: Database,
    projects: ["User Data Modeling", "Aggregation Pipelines"],
  },
  "TailwindCSS": {
    icon: Wind,
    projects: ["Design System", "Responsive Layout Engine"],
  },
};

const SkillCard: FC<SkillCardProps> = ({ title, level, index }) => {
  const [flipped, setFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const data = skillData[title];
  if (!data) return null;
  const Icon = data.icon;

  const isPrimary = title === "React.js";

  // Smooth Tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const smoothX = useSpring(x, { stiffness: 120, damping: 18 });
  const smoothY = useSpring(y, { stiffness: 120, damping: 18 });

  const rotateX = useTransform(smoothY, [-100, 100], [6, -6]);
  const rotateY = useTransform(smoothX, [-100, 100], [-6, 6]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const posX = e.clientX - rect.left - rect.width / 2;
    const posY = e.clientY - rect.top - rect.height / 2;

    x.set(posX);
    y.set(posY);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12 }}
      viewport={{ once: true }}
      className={`relative w-full max-w-[340px] h-[380px] ${
        isPrimary ? "scale-110" : ""
      }`}
      style={{ perspective: 1500 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{ rotateX, rotateY }}
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="relative w-full h-full cursor-pointer rounded-3xl"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-full h-full"
          onClick={() => setFlipped(!flipped)}
        >
          {/* FRONT */}
          <div
            className={`absolute inset-0 rounded-3xl p-8
            backdrop-blur-xl border border-white/10
            shadow-[0_20px_50px_rgba(0,0,0,0.5)]
            ${
              isPrimary
                ? "bg-gradient-to-br from-cyan-500/10 to-blue-500/10"
                : "bg-white/5"
            }`}
            style={{ backfaceVisibility: "hidden" }}
          >
            <div className="flex flex-col h-full justify-between">
              <div>
                <div
                  className={`w-14 h-14 flex items-center justify-center 
                  rounded-2xl mb-6
                  ${
                    isPrimary
                      ? "bg-gradient-to-br from-cyan-500/30 to-blue-500/30"
                      : "bg-white/10"
                  }`}
                >
                  <Icon size={28} className="text-cyan-400" />
                </div>

                <h3 className="text-white text-xl font-semibold">
                  {title}
                </h3>

                <p className="text-gray-400 text-sm mt-1">
                  Professional Skill
                </p>
              </div>

              <div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${level}%` }}
                    transition={{ duration: 1.2 }}
                    className="h-full rounded-full bg-cyan-400"
                  />
                </div>

                <p className="text-cyan-400 text-sm mt-2">
                  {level}%
                </p>
              </div>
            </div>
          </div>

          {/* BACK */}
          <div
            className="absolute inset-0 rounded-3xl p-8
            bg-[#0F172A]
            border border-white/10
            shadow-[0_20px_50px_rgba(0,0,0,0.6)]
            flex flex-col justify-center"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <h4 className="text-white font-semibold mb-6">
              Key Projects
            </h4>

            <ul className="space-y-3">
              {data.projects.map((project: string, i: number) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-gray-300 text-sm"
                >
                  • {project}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default SkillCard;