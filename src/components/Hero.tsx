/* eslint-disable @typescript-eslint/no-unused-vars */
import { type FC } from "react";
import { motion } from "framer-motion";
import FloatingIcons from "./FloatingIcons";

const Hero: FC = () => {
  const bubbles = Array.from({ length: 20 });

  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center lg:justify-between px-6 md:px-16 py-16 overflow-hidden">
      
      {/* LEFT TEXT */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="flex-1 max-w-xl text-center lg:text-left mb-12 lg:mb-0"
      >
        <div className="mb-4 inline-block px-4 py-1 rounded-full bg-gradient-to-r from-blue-900 to-blue-700 text-cyan-300 font-semibold shadow-lg">
          Track & Level Up
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Upgrade Your Skills with{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Interactive Learning
          </span>
        </h1>

        <p className="text-gray-400 mb-8 text-lg">
          Add courses, track progress, and level up your skills with interactive dashboards & animations.
        </p>

        <motion.button
          whileHover={{
            scale: 1.08,
            boxShadow: "0px 20px 40px rgba(34,211,238,0.5)",
          }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold"
        >
          Add Course
        </motion.button>
      </motion.div>

      {/* RIGHT CARD */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative flex-1 w-full max-w-md h-[320px] md:h-[360px] rounded-2xl p-[2px]"
      >
        {/* Animated Border */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 animate-[spin_8s_linear_infinite] opacity-40 blur-xl"></div>

        {/* Glass Card */}
        <div className="relative w-full h-full rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 p-6 overflow-hidden">
          
          {/* Light Sweep */}
          <motion.div
            animate={{ x: ["-100%", "150%"] }}
            transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
            className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent rotate-12"
          />

          <h2 className="text-white font-bold text-xl mb-4 text-center relative z-10">
            Your Courses
          </h2>

          <p className="text-gray-400 text-sm mb-6 text-center relative z-10">
            Active courses & achievements
          </p>

          <FloatingIcons />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;