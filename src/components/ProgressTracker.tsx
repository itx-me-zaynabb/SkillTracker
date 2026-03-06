import type { FC } from "react";
import { motion } from "framer-motion";

const skills = [
  { name: "React.js", level: "Advanced", icon: "⚛️" },
  { name: "TypeScript", level: "Intermediate", icon: "📘" },
  { name: "TailwindCSS", level: "Advanced", icon: "🎨" },
  { name: "Framer Motion", level: "Intermediate", icon: "🎬" },
  { name: "Node.js", level: "Intermediate", icon: "🟢" },
  { name: "API Integration", level: "Advanced", icon: "🔗" },
];

const ProgressTracker: FC = () => {
  return (
    <section className="py-20 px-6 md:px-12 overflow-hidden">
      
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-14">
        Skill Universe
      </h2>

      {/* Center Orbit */}
      <div className="relative flex justify-center items-center mb-16">

        {/* Orbit Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute w-[220px] h-[220px] md:w-[260px] md:h-[260px] border border-cyan-400/20 rounded-full"
        />

        {/* Core */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="relative bg-gradient-to-br from-cyan-500 to-blue-600 text-white w-24 h-24 md:w-28 md:h-28 flex items-center justify-center rounded-full text-sm md:text-base font-semibold shadow-[0_0_25px_rgba(0,255,255,0.4)]"
        >
          Skill Core
        </motion.div>

      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl mx-auto">

        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="bg-gradient-to-br from-[#112D50] to-[#0B1E3D] border border-cyan-400/20 p-5 rounded-xl text-center backdrop-blur-lg shadow-md hover:shadow-[0_0_20px_rgba(0,255,255,0.25)] transition"
          >
            <div className="text-2xl mb-2">{skill.icon}</div>

            <h3 className="text-white text-sm md:text-base font-semibold">
              {skill.name}
            </h3>

            <p className="text-cyan-300 text-xs md:text-sm mt-1">
              {skill.level}
            </p>
          </motion.div>
        ))}

      </div>

    </section>
  );
};

export default ProgressTracker;