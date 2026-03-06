import { motion } from "framer-motion";

const skills = [
  { name: "React.js", current: 85, target: 95 },
  { name: "TypeScript", current: 75, target: 90 },
  { name: "TailwindCSS", current: 80, target: 90 },
  { name: "Framer Motion", current: 70, target: 85 },
  { name: "API Integration", current: 65, target: 85 },
];

export default function SkillComparison() {
  return (
    <section className="py-20 px-6">
      <h2 className="text-3xl font-bold text-center mb-12">
        Skill Growth
      </h2>

      <div className="max-w-3xl mx-auto space-y-8">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="glass-card"
          >
            <div className="flex justify-between mb-2">
              <span className="font-semibold">{skill.name}</span>
              <span className="text-sm text-gray-300">
                {skill.current}% → {skill.target}%
              </span>
            </div>

            {/* Current Skill */}
            <div className="w-full bg-gray-700 rounded-full h-3 mb-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.current}%` }}
                transition={{ duration: 1 }}
                className="h-3 bg-cyan-400"
              />
            </div>

            {/* Target Skill */}
            <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.target}%` }}
                transition={{ duration: 1.5 }}
                className="h-2 bg-blue-500"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}