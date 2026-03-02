import { motion } from "framer-motion";

{/* SKILL GROWTH TIMELINE */}

<div className="mt-28">
  <h3 className="text-3xl font-bold text-white text-center mb-12">
    Skill Growth Journey
  </h3>

  <div className="relative max-w-3xl mx-auto">
    <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-cyan-400/30" />

    {[
      { year: "2022", text: "Started with HTML, CSS & basic JS" },
      { year: "2023", text: "Built React applications & REST APIs" },
      { year: "2024", text: "Full-stack projects with Node & MongoDB" },
      { year: "2025", text: "Optimized scalable production-ready apps" },
    ].map((item, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className={`mb-12 flex ${
          index % 2 === 0 ? "justify-start" : "justify-end"
        }`}
      >
        <div className="bg-gradient-to-br from-[#112D50] to-[#0B1E3D] p-6 rounded-xl w-[45%] border border-cyan-400/20 shadow-lg">
          <h4 className="text-cyan-300 font-bold mb-2">{item.year}</h4>
          <p className="text-white text-sm">{item.text}</p>
        </div>
      </motion.div>
    ))}
  </div>
</div>