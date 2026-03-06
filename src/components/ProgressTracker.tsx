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
    <section className="py-24 px-6 md:px-12 relative overflow-hidden">
      
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-20">
        Skill Universe
      </h2>

      {/* Center Core */}
      <div className="relative max-w-5xl mx-auto flex justify-center items-center">

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute w-[420px] h-[420px] border border-cyan-400/20 rounded-full"
        />

        <motion.div
          className="relative z-10 bg-gradient-to-br from-cyan-500 to-blue-600 text-white w-40 h-40 flex items-center justify-center rounded-full text-lg font-bold shadow-[0_0_40px_rgba(0,255,255,0.5)]"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          Skill Core
        </motion.div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-10 max-w-4xl mx-auto mt-20">

        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.08 }}
            className="bg-gradient-to-br from-[#112D50] to-[#0B1E3D] border border-cyan-400/20 p-6 rounded-2xl text-center backdrop-blur-xl shadow-[0_0_25px_rgba(0,255,255,0.12)] hover:shadow-[0_0_40px_rgba(0,255,255,0.3)] transition"
          >
            <div className="text-3xl mb-3">{skill.icon}</div>

            <h3 className="text-white font-semibold mb-1">
              {skill.name}
            </h3>

            <p className="text-cyan-300 text-sm">
              {skill.level}
            </p>
          </motion.div>
        ))}

      </div>
    </section>
  );
};

export default ProgressTracker;