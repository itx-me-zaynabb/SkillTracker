import type { FC } from "react";
import { motion } from "framer-motion";
import FloatingIcons from "./FloatingIcons";

const Hero: FC = () => {
  const bubbles = Array.from({ length: 25 });

  return (
    <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-12 lg:px-20 py-16 overflow-hidden">
      
      {/* Background Bubbles */}
      <div className="bubbles">
        {bubbles.map((_, i) => (
          <span key={i} className={`bubble bubble-${i}`}></span>
        ))}
      </div>

      {/* LEFT TEXT */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.2 } },
        }}
        className="flex-1 z-10 max-w-lg text-center md:text-left mb-12 md:mb-0"
      >
        <motion.div
          variants={{
            hidden: { opacity: 0, y: -20 },
            visible: { opacity: 1, y: 0 },
          }}
          className="mb-4 inline-block px-3 py-1 rounded-full bg-gradient-to-r from-blue-900 to-blue-700 text-cyan-300 font-semibold shadow-lg"
        >
          Track & Level Up
        </motion.div>

        <motion.h1
          variants={{
            hidden: { opacity: 0, y: 60, rotateX: 20 },
            visible: { opacity: 1, y: 0, rotateX: 0 },
          }}
          transition={{ duration: 1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 leading-tight"
          style={{ transformStyle: "preserve-3d" }}
        >
          Upgrade Your Skills with{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Interactive Learning
          </span>
        </motion.h1>

        <motion.p
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
          className="text-gray-400 mb-6 text-base md:text-lg"
        >
          Add courses, track progress, and level up your skills with interactive dashboards & animations.
        </motion.p>

        <motion.button
          whileHover={{
            scale: 1.08,
            boxShadow: "0px 15px 40px rgba(34,211,238,0.5)",
          }}
          whileTap={{ scale: 0.95 }}
          className="btn-accent transition-all duration-300"
        >
          Add Course
        </motion.button>
      </motion.div>

      {/* RIGHT CARD */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="relative flex-1 w-full max-w-sm h-[280px] sm:h-[320px] md:h-[340px] glass-card p-6 transition-transform duration-300 overflow-hidden"
      >
        {/* Background Animated Text */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center text-5xl md:text-6xl font-bold text-white opacity-5 select-none pointer-events-none"
        >
          LEVEL UP
        </motion.div>

        <h2 className="text-white font-bold text-xl mb-4 text-center relative z-10">
          Your Courses
        </h2>

        <p className="text-gray-400 text-sm mb-6 text-center relative z-10">
          Floating icons represent active courses & achievements
        </p>

        <FloatingIcons />
      </motion.div>
    </section>
  );
};

export default Hero;