/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
import type { FC } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";

const skills = [
  { name: "React", percent: 85, color: "#61dafb" },
  { name: "TypeScript", percent: 75, color: "#3178c6" },
  { name: "Node", percent: 65, color: "#68a063" },
];

const SkillAnalytics: FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  if (inView) controls.start("visible");

  return (
    <section className="py-24 px-6 md:px-12 bg-[#0B1E3D]">
      <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">
        Skill Analytics
      </h2>

      <div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto"
      >
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0, transition: { delay: i * 0.2 } },
            }}
            initial="hidden"
            animate={controls}
            whileHover={{
              scale: 1.05,
              boxShadow: `0 0 20px ${skill.color}`,
            }}
            className="glass-card p-8 rounded-xl text-center cursor-pointer"
          >
            <motion.div
              className="relative w-32 h-32 mx-auto mb-6"
              initial={{ rotate: -90 }}
              animate={{ rotate: 0 }}
            >
              {/* Background Circle */}
              <div className="absolute inset-0 rounded-full border-8 border-white/10"></div>

              {/* Animated Progress Circle */}
              <motion.div
                className="absolute inset-0 rounded-full border-8"
                style={{
                  borderColor: skill.color,
                  clipPath: "inset(0 0 100% 0)",
                }}
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                animate={{ clipPath: `inset(${100 - skill.percent}% 0 0 0)` }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              ></motion.div>

              {/* Animated Percentage */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center text-white font-bold text-xl md:text-2xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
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