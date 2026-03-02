import type { FC } from "react";
import { motion } from "framer-motion";

const ProgressTracker: FC = () => {
  return (
    <section className="py-24 px-6 md:px-12">
      <h2 className="text-3xl font-bold text-white text-center mb-16">
        Skill Growth Journey
      </h2>

      <div className="relative max-w-4xl mx-auto">
        {/* Vertical Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-cyan-400/30 -translate-x-1/2" />

        {[
          { year: "2022", text: "Started with HTML, CSS & JavaScript" },
          { year: "2023", text: "Built React applications & REST APIs" },
          { year: "2024", text: "Full-stack with Node.js & MongoDB" },
          { year: "2025", text: "Production-level scalable systems" },
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -120 : 120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className={`mb-16 flex ${
              index % 2 === 0 ? "justify-start" : "justify-end"
            }`}
          >
            <div className="relative w-[45%] bg-gradient-to-br from-[#112D50] to-[#0B1E3D] p-6 rounded-2xl border border-cyan-400/20 shadow-[0_0_25px_rgba(0,255,255,0.15)] backdrop-blur-lg hover:scale-105 transition-transform duration-300">
              
              {/* Dot */}
              <div className="absolute top-6 -right-3 w-6 h-6 bg-cyan-400 rounded-full blur-sm" />

              <h4 className="text-cyan-300 font-bold text-lg mb-2">
                {item.year}
              </h4>
              <p className="text-white text-sm leading-relaxed">
                {item.text}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProgressTracker;