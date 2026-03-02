import { useRef, useState, type FC } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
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
  const Icon = data?.icon;

  // 3D Tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const posX = e.clientX - rect.left - rect.width / 2;
    const posY = e.clientY - rect.top - rect.height / 2;

    x.set(posX);
    y.set(posY);
  };

  const resetTilt = () => {
    x.set(0);
    y.set(0);
  };

  if (!data) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15, type: "spring" }}
      viewport={{ once: true }}
      className="relative perspective-[1600px]"
    >
      <motion.div
        ref={cardRef}
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="relative group cursor-pointer"
        onClick={() => setFlipped(!flipped)}
      >
        {/* Animated Border Frame */}
        <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 opacity-60 blur-sm group-hover:opacity-100 transition duration-500" />

        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* FRONT SIDE */}
          <div
            className="absolute inset-0 rounded-3xl p-8
            bg-white/5 backdrop-blur-2xl
            border border-white/10
            shadow-[0_40px_80px_rgba(0,0,0,0.5)]
            overflow-hidden"
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* Floating Orb */}
            <div className="absolute -top-16 -right-16 w-52 h-52 bg-cyan-400/10 rounded-full blur-3xl group-hover:scale-110 transition duration-700" />

            <div className="flex items-center justify-between mb-10 relative z-10">
              <motion.div
                whileHover={{ rotate: 15, scale: 1.15 }}
                transition={{ type: "spring", stiffness: 250 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-cyan-400 blur-xl opacity-30 group-hover:opacity-70 transition duration-500 rounded-xl" />
                <div className="relative w-16 h-16 flex items-center justify-center rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md">
                  {Icon && <Icon size={34} className="text-cyan-400" />}
                </div>
              </motion.div>

              <div className="text-right">
                <h3 className="text-white text-xl font-semibold tracking-wide">
                  {title}
                </h3>
                <span className="text-cyan-300 text-sm">
                  {level}% Expertise
                </span>
              </div>
            </div>

            {/* Progress */}
            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden relative z-10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${level}%` }}
                transition={{ duration: 1.6 }}
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_25px_rgba(34,211,238,0.9)]"
              />
            </div>

            <p className="text-xs text-cyan-300 mt-6 opacity-70 text-center">
              Click to view projects
            </p>
          </div>

          {/* BACK SIDE (Ultra Modern Projects View) */}
          <div
            className="absolute inset-0 rounded-3xl p-8
            bg-gradient-to-br from-[#0B1E3D]/95 to-[#112D50]/95
            backdrop-blur-2xl
            border border-white/10
            shadow-[0_40px_80px_rgba(0,0,0,0.6)]
            flex flex-col justify-center"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <h4 className="text-white font-semibold mb-6 text-center tracking-wide">
              Featured Projects
            </h4>

            <ul className="space-y-3">
              {data.projects.map((project: string, i: number) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.15 }}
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