import { useRef, useState, type FC } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Atom, FileCode2, Server, Database, Wind } from "lucide-react";

interface SkillCardProps {
  title: string;
  level: number;
  index: number;
}

const skillData: any = {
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

  // Magnetic Tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-60, 60], [8, -8]);
  const rotateY = useTransform(x, [-60, 60], [-8, 8]);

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
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, type: "spring" }}
      viewport={{ once: true }}
      className="relative w-full h-[300px] sm:h-[340px] md:h-[380px] max-w-[280px] sm:max-w-[320px] md:max-w-[360px]"
      style={{ perspective: 1600 }}
    >
      <motion.div
        ref={cardRef}
        style={{ rotateX, rotateY }}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="relative w-full h-full cursor-pointer rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-lg"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.6 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-full h-full"
          onClick={() => setFlipped(!flipped)}
        >
          {/* ===== FRONT ===== */}
          <div
            className="absolute inset-0 rounded-[2rem] sm:rounded-[2.5rem] p-8
            bg-gradient-to-br from-[#0B1E3D]/90 to-[#112D50]/90
            backdrop-blur-2xl border border-white/10
            shadow-[0_30px_70px_rgba(0,0,0,0.6)]
            overflow-hidden"
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* Neon Glow */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="absolute -top-28 -right-28 w-60 h-60
              bg-gradient-to-r from-cyan-400/30 via-purple-400/30 to-pink-400/30
              rounded-full blur-3xl animate-pulse"
            />

            <div className="flex justify-between items-center mb-10 relative z-10">
              <motion.div
                whileHover={{ scale: 1.15, rotate: 10 }}
                transition={{ type: "spring", stiffness: 250 }}
                className="w-16 h-16 flex items-center justify-center 
                rounded-2xl bg-white/5 border border-white/10"
              >
                <Icon size={32} className="text-cyan-400" />
              </motion.div>

              <div className="text-right">
                <h3 className="text-white text-xl font-semibold tracking-wide">
                  {title}
                </h3>
                <p className="text-cyan-300 text-sm">{level}% Expertise</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden relative z-10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${level}%` }}
                transition={{ duration: 1.4 }}
                className="h-full rounded-full
                bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500
                shadow-[0_0_20px_rgba(34,211,238,0.9)]"
              />
            </div>

            <p className="text-xs text-cyan-300 mt-6 text-center opacity-70">
              Click to explore projects
            </p>
          </div>

          {/* ===== BACK ===== */}
          <div
            className="absolute inset-0 rounded-[2rem] sm:rounded-[2.5rem] p-8
            bg-gradient-to-br from-[#0B1E3D] to-[#091428]
            backdrop-blur-2xl border border-white/10
            shadow-[0_30px_70px_rgba(0,0,0,0.7)]
            flex flex-col justify-center"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <h4 className="text-white font-semibold text-center mb-6 tracking-wide">
              Featured Projects
            </h4>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {data.projects.map((project: string, i: number) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.12 }}
                  className="text-cyan-300 text-sm border-b border-white/10 pb-2"
                >
                  {project}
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