import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const milestones = [
  {
    title: "Started Web Development",
    description: "Learned HTML, CSS and built my first webpage.",
    icon: "🌱",
  },
  {
    title: "JavaScript Journey",
    description: "Built interactive UI and small JS projects.",
    icon: "⚡",
  },
  {
    title: "React Projects",
    description: "Created modern UI apps using React + Tailwind.",
    icon: "🚀",
  },
  {
    title: "Advanced Frontend",
    description: "Working with TypeScript, APIs and animations.",
    icon: "🏆",
  },
];

export default function MilestoneCarousel() {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % milestones.length);
  };

  const prevSlide = () => {
    setIndex((prev) =>
      prev === 0 ? milestones.length - 1 : prev - 1
    );
  };

  return (
    <section className="py-20 px-6 bg-[#0B1E3D] text-white">
      <h2 className="text-3xl font-bold text-center mb-12">
        Learning Milestones
      </h2>

      <div className="max-w-xl mx-auto relative">

        {/* Card */}
        <div className="overflow-hidden relative h-60">

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ x: 200, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -200, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-[#122B52] p-8 rounded-xl border border-blue-800 text-center"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="text-4xl mb-4"
              >
                {milestones[index].icon}
              </motion.div>

              <h3 className="text-xl font-semibold">
                {milestones[index].title}
              </h3>

              <p className="text-gray-300 mt-3 text-sm">
                {milestones[index].description}
              </p>
            </motion.div>
          </AnimatePresence>

        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-6">

          <button
            onClick={prevSlide}
            className="px-5 py-2 bg-blue-800 rounded-lg hover:bg-cyan-500 transition"
          >
            Previous
          </button>

          <button
            onClick={nextSlide}
            className="px-5 py-2 bg-blue-800 rounded-lg hover:bg-cyan-500 transition"
          >
            Next
          </button>

        </div>

      </div>
    </section>
  );
}