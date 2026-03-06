import { motion } from "framer-motion";

const stages = [
  {
    title: "Beginner",
    description: "HTML, CSS fundamentals",
    status: "completed",
    icon: "🌱",
  },
  {
    title: "Intermediate",
    description: "JavaScript & React basics",
    status: "completed",
    icon: "⚡",
  },
  {
    title: "Advanced",
    description: "TypeScript, APIs, animations",
    status: "progress",
    icon: "🚀",
  },
  {
    title: "Expert",
    description: "System design & scalability",
    status: "locked",
    icon: "🏆",
  },
];

export default function LearningPath() {
  return (
    <section className="py-20 px-6 bg-[#0B1E3D] text-white">
      <h2 className="text-3xl font-bold text-center mb-16">
        My Learning Journey
      </h2>

      <div className="relative max-w-6xl mx-auto">

        {/* connecting line */}
        <div className="absolute top-12 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-40"></div>

        <div className="grid md:grid-cols-4 gap-10 relative">
          {stages.map((stage, index) => (
            <motion.div
              key={index}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.2, type: "spring" }}
              whileHover={{ scale: 1.07 }}
              className="relative text-center"
            >

              {/* glowing dot */}
              <div
                className={`w-6 h-6 mx-auto rounded-full mb-6
                ${
                  stage.status === "completed"
                    ? "bg-green-400 shadow-lg shadow-green-400/50"
                    : stage.status === "progress"
                    ? "bg-cyan-400 shadow-lg shadow-cyan-400/50 animate-pulse"
                    : "bg-gray-500"
                }`}
              ></div>

              {/* card */}
              <div className="bg-[#122B52] p-6 rounded-xl border border-blue-800 hover:border-cyan-400 transition">

                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="text-3xl mb-3"
                >
                  {stage.icon}
                </motion.div>

                <h3 className="font-semibold text-lg">{stage.title}</h3>

                <p className="text-sm text-gray-300 mt-2">
                  {stage.description}
                </p>

                <span
                  className={`text-xs mt-3 inline-block px-3 py-1 rounded-full
                  ${
                    stage.status === "completed"
                      ? "bg-green-500/20 text-green-300"
                      : stage.status === "progress"
                      ? "bg-cyan-500/20 text-cyan-300"
                      : "bg-gray-500/20 text-gray-300"
                  }`}
                >
                  {stage.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}