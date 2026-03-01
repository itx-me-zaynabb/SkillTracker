import { FC } from "react";
import { motion } from "framer-motion";
import FloatingIcons from "./FloatingIcons";

const Hero: FC = () => {
  const bubbles = Array.from({ length: 25 });

  const headingWords = [
    "Upgrade",
    "Your",
    "Skills",
    "with",
    "Interactive",
    "Learning",
  ];

  return (
    <section className="relative h-screen flex flex-col md:flex-row items-center justify-between px-6 overflow-hidden bg-[#0B1E3D]">
      
      {/* Background Bubbles */}
      <div className="bubbles">
        {bubbles.map((_, i) => (
          <span key={i} className={`bubble bubble-${i}`}></span>
        ))}
      </div>

      {/* LEFT CONTENT */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.15 },
          },
        }}
        className="flex-1 z-10 max-w-xl text-center md:text-left"
      >
        {/* Badge */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: -20 },
            visible: { opacity: 1, y: 0 },
          }}
          className="mb-6 inline-block px-4 py-1 rounded-full bg-gradient-to-r from-blue-900 to-blue-700 text-cyan-300 font-semibold shadow-lg"
        >
          Track & Level Up
        </motion.div>

        {/* Animated Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight flex flex-wrap gap-2 justify-center md:justify-start">
          {headingWords.map((word, index) => (
            <motion.span
              key={index}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.6 }}
              className={`${
                word === "Interactive" || word === "Learning"
                  ? "bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent animate-pulse"
                  : ""
              }`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Paragraph */}
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.8 }}
          className="text-gray-300 mb-8 text-lg"
        >
          Add courses, track progress, and level up your skills with smooth
          dashboards, gamification, and engaging animations.
        </motion.p>

        {/* Premium CTA Button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="relative px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl shadow-2xl overflow-hidden group"
        >
          <span className="relative z-10 flex items-center gap-2">
            Add Course
            <motion.span
              initial={{ x: -5 }}
              animate={{ x: 5 }}
              transition={{
                repeat: Infinity,
                repeatType: "reverse",
                duration: 1,
              }}
            >
              →
            </motion.span>
          </span>

          <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.button>
      </motion.div>

      {/* RIGHT GLASS CARD (Increased Width) */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="relative flex-1 max-w-md lg:max-w-lg glass-card p-10 mt-12 md:mt-0 backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl"
      >
        <h2 className="text-white font-bold text-2xl mb-4 text-center">
          Your Courses
        </h2>

        <p className="text-gray-300 text-sm mb-8 text-center">
          Floating icons represent active courses & achievements
        </p>

        <FloatingIcons />
      </motion.div>
    </section>
  );
};

export default Hero;