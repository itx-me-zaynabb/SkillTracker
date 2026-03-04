import { FC } from "react";
import { motion } from "framer-motion";

const skills = [
  { name: "React", percent: 85 },
  { name: "TypeScript", percent: 75 },
  { name: "Node", percent: 65 },
];

const SkillAnalytics: FC = () => {
  return (
    <section className="py-24 px-6 md:px-12">
      <h2 className="text-3xl font-bold text-white text-center mb-16">
        Skill Analytics
      </h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="glass-card p-8 rounded-xl text-center"
          >
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full border-8 border-white/10"></div>
              <div
                className="absolute inset-0 rounded-full border-8 border-cyan-400"
                style={{
                  clipPath: `inset(${100 - skill.percent}% 0 0 0)`
                }}
              ></div>
              <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-xl">
                {skill.percent}%
              </div>
            </div>

            <h3 className="text-white font-semibold">{skill.name}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SkillAnalytics;