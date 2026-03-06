import { FC } from "react";
import { motion } from "framer-motion";

const skills = [
  { name: "React", percent: 85, color: "#61dafb" },
  { name: "TypeScript", percent: 75, color: "#3178c6" },
  { name: "Node", percent: 65, color: "#68a063" },
];

const SkillAnalytics: FC = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#0B1E3D]">
      <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">
        Skill Analytics
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: i * 0.2, duration: 0.8 }}
            whileHover={{
              scale: 1.05,
              boxShadow: `0 0 20px ${skill.color}`,
            }}
            className="glass-card p-8 rounded-xl text-center cursor-pointer"
          >
            <motion.div
              className="relative w-32 h-32 mx-auto mb-6"
              initial={{ rotate: -90 }}
              whileInView={{ rotate: 0 }}
              viewport={{ once: true }}
            >
              {/* Background Circle */}
              <div className="absolute inset-0 rounded-full border-8 border-white/10"></div>

              {/* Animated Progress Circle */}
              <motion.div
                className="absolute inset-0 rounded-full border-8"
                style={{ borderColor: skill.color, clipPath: "inset(100% 0 0 0)" }}
                whileInView={{ clipPath: `inset(${100 - skill.percent}% 0 0 0)` }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                viewport={{ once: true }}
              ></motion.div>

              {/* Percentage Text */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center text-white font-bold text-xl md:text-2xl"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                viewport={{ once: true }}
              >
                {skill.percent}%
              </motion.div>
            </motion.div>

            <h3 className="text-white font-semibold text-lg md:text-xl mt-2">
              {skill.name}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SkillAnalytics;