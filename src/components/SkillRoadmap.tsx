import { motion } from "framer-motion";

const roadmap = [
  {
    title: "Frontend Basics",
    skills: ["HTML", "CSS", "JavaScript"]
  },
  {
    title: "React Fundamentals",
    skills: ["Components", "Props", "Hooks"]
  },
  {
    title: "Advanced React",
    skills: ["Context API", "Performance", "Routing"]
  },
  {
    title: "Full Stack Integration",
    skills: ["Node.js", "APIs", "MongoDB"]
  }
];

export default function SkillRoadmap() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">

      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Learning Roadmap
        </h2>
        <p className="text-gray-400 mt-3">
          Follow the path to become a full stack developer
        </p>
      </div>

      <div className="relative">

        <div className="absolute left-1/2 top-0 w-[2px] h-full bg-white/10 -translate-x-1/2"/>

        <div className="space-y-16">

          {roadmap.map((item, i) => (

            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row items-center md:items-start gap-6"
            >

              <div className="bg-cyan-500 w-6 h-6 rounded-full shadow-lg shadow-cyan-500/40"/>

              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 w-full md:w-[400px]">

                <h3 className="text-white font-semibold text-lg mb-3">
                  {item.title}
                </h3>

                <div className="flex flex-wrap gap-2">

                  {item.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="text-sm bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}