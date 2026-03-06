import { motion } from "framer-motion";

type RoadmapItem = {
  phase: string;
  title: string;
  description: string;
};

const roadmap: RoadmapItem[] = [
  {
    phase: "Phase 1",
    title: "Frontend Foundations",
    description: "HTML, CSS, JavaScript, Git, responsive layouts"
  },
  {
    phase: "Phase 2",
    title: "React Development",
    description: "React.js, hooks, reusable components, state management"
  },
  {
    phase: "Phase 3",
    title: "Advanced UI",
    description: "TypeScript, TailwindCSS, Framer Motion animations"
  },
  {
    phase: "Phase 4",
    title: "Real Projects",
    description: "Dashboards, AI tools, API integrations"
  },
  {
    phase: "Phase 5",
    title: "Job Ready",
    description: "Portfolio, GitHub projects, recruiter ready UI"
  }
];

export default function SkillRoadmap() {
  return (
    <section className="relative py-24 px-6 bg-[#0B1E3D] overflow-hidden">
      
      {/* title */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center text-4xl md:text-5xl font-bold text-white mb-20"
      >
        Skill Development Roadmap
      </motion.h2>

      {/* timeline */}
      <div className="relative max-w-5xl mx-auto">

        {/* vertical line */}
        <div className="absolute left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-cyan-400 to-blue-500 transform -translate-x-1/2" />

        {roadmap.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className={`mb-16 flex ${
              index % 2 === 0 ? "justify-start" : "justify-end"
            }`}
          >
            {/* card */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative w-full md:w-[45%] bg-gradient-to-br from-[#112A52] to-[#0B1E3D] border border-cyan-500/30 rounded-2xl p-6 shadow-lg"
            >
              {/* glowing dot */}
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 md:left-auto md:-right-8 md:translate-x-0 w-5 h-5 bg-cyan-400 rounded-full shadow-[0_0_15px_#22d3ee]" />

              <p className="text-cyan-400 text-sm mb-2">{item.phase}</p>

              <h3 className="text-white text-xl font-semibold mb-2">
                {item.title}
              </h3>

              <p className="text-gray-300 text-sm">
                {item.description}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}