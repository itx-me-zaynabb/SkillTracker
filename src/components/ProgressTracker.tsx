// ProgressTracker.tsx
import type { FC } from "react";
import SkillCard from "./SkillCard";

const mainSkills = [
  { title: "React.js", level: 88 },
  { title: "TypeScript", level: 82 },
  { title: "Node.js", level: 78 },
  { title: "MongoDB", level: 74 },
  { title: "TailwindCSS", level: 85 },
];

const ProgressTracker: FC = () => {
  return (
    <section
      id="skills"
      className="relative py-28 px-6 md:px-16 bg-[#0B1E3D] overflow-hidden"
    >
      {/* Section Glow Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] top-0 left-1/4 rounded-full" />
        <div className="absolute w-[400px] h-[400px] bg-blue-500/10 blur-[120px] bottom-0 right-1/4 rounded-full" />
      </div>

      <div className="relative z-10">
        <h2 className="text-4xl font-extrabold text-center text-white mb-6">
          Core Technical Stack
        </h2>

        <p className="text-center text-cyan-200 max-w-2xl mx-auto mb-16">
          Focused expertise in modern frontend & backend technologies,
          optimized for scalable, production-ready applications.
        </p>

        {/* Split Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {mainSkills.map((skill, index) => (
            <SkillCard
              key={index}
              title={skill.title}
              level={skill.level}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgressTracker;