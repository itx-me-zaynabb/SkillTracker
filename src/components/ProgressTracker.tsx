import { FC, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SkillCard from "./SkillCard";

interface Skill {
  title: string;
  level: number;
  category: "Frontend" | "Backend" | "Database";
}

const skills: Skill[] = [
  { title: "React.js", level: 88, category: "Frontend" },
  { title: "TypeScript", level: 82, category: "Frontend" },
  { title: "TailwindCSS", level: 85, category: "Frontend" },
  { title: "Node.js", level: 78, category: "Backend" },
  { title: "MongoDB", level: 74, category: "Database" },
];

const filters = ["All", "Frontend", "Backend", "Database"];

const ProgressTracker: FC = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredSkills =
    activeFilter === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeFilter);

  return (
    <section
      id="skills"
      className="relative py-28 px-6 md:px-16 bg-[#0B1E3D] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] top-0 left-1/4 rounded-full" />
        <div className="absolute w-[400px] h-[400px] bg-blue-500/10 blur-[120px] bottom-0 right-1/4 rounded-full" />
      </div>

      <div className="relative z-10">
        <h2 className="text-4xl font-extrabold text-center text-white mb-6">
          Core Technical Stack
        </h2>

        <p className="text-center text-cyan-200 max-w-2xl mx-auto mb-12">
          Focused expertise across modern frontend, backend and database technologies.
        </p>

        {/* FILTER BUTTONS */}
        <div className="flex justify-center gap-4 mb-16 flex-wrap">
          {filters.map((filter) => (
            <motion.button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300
              ${
                activeFilter === filter
                  ? "text-black bg-gradient-to-r from-cyan-400 to-blue-400 shadow-lg"
                  : "text-cyan-300 border border-cyan-400/40 hover:border-cyan-400"
              }`}
            >
              {filter}
            </motion.button>
          ))}
        </div>

        {/* SKILL CARDS */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          <AnimatePresence>
            {filteredSkills.map((skill, index) => (
              <SkillCard
                key={skill.title}
                title={skill.title}
                level={skill.level}
                index={index}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgressTracker;