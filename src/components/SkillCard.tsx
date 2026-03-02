/* eslint-disable @typescript-eslint/no-explicit-any */
import { useRef, type FC } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Atom, FileCode2, Server, Database, Wind } from "lucide-react";

interface SkillCardProps {
  title: string;
  level: number;
  index: number;
}

const skillIcons: { [key: string]: any } = {
  "React.js": Atom,
  "TypeScript": FileCode2,
  "Node.js": Server,
  "MongoDB": Database,
  "TailwindCSS": Wind,
};

const SkillCard: FC<SkillCardProps> = ({ title, level, index }) => {
  const Icon = skillIcons[title];
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D Tilt Motion
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [12, -12]);
  const rotateY = useTransform(x, [-100, 100], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const posX = e.clientX - rect.left - rect.width / 2;
    const posY = e.clientY - rect.top - rect.height / 2;

    x.set(posX);
    y.set(posY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15, type: "spring" }}
      viewport={{ once: true }}
      className="relative"
    >
      <motion.div
        ref={cardRef}
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="relative group rounded-3xl p-[1px] 
        bg-gradient-to-br from-cyan-400/30 via-blue-500/30 to-purple-500/30"
      >
        {/* Border Beam Animation */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden">
          <motion.div
            animate={{ x: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            className="w-1/3 h-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
          />
        </div>

        {/* Card Body */}
        <div
          className="relative rounded-3xl p-8 
          bg-gradient-to-br from-[#0B1E3D]/90 to-[#112D50]/90
          backdrop-blur-2xl border border-white/10
          shadow-[0_40px_80px_rgba(0,0,0,0.5)]
          overflow-hidden"
        >
          {/* Floating Orb */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-400/10 rounded-full blur-3xl group-hover:scale-110 transition duration-700" />

          {/* Top Section */}
          <div className="flex items-center justify-between mb-10 relative z-10">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.2 }}
              transition={{ type: "spring", stiffness: 250 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-cyan-400 blur-xl opacity-30 group-hover:opacity-70 transition duration-500 rounded-xl" />
              <div className="relative w-16 h-16 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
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

          {/* Animated Progress */}
          <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden relative z-10">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${level}%` }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
              className="h-full rounded-full 
              bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500
              shadow-[0_0_25px_rgba(34,211,238,0.9)]"
            />
          </div>

          {/* Subtle Floating Accent Line */}
          <motion.div
            animate={{ x: [0, 40, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute bottom-6 left-10 w-24 h-[2px] bg-cyan-400/40"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SkillCard;