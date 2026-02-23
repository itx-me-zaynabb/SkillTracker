import { FC } from "react";
import { motion } from "framer-motion";
import FloatingIcons from "./FloatingIcons";

const Hero: FC = () => {
  // Bubbles array
  const bubbles = Array.from({ length: 15 });

  return (
    <section className="relative h-screen flex flex-col md:flex-row items-center justify-between px-6 overflow-hidden">
      
      {/* Background Bubbles */}
      <div className="bubbles">
        {bubbles.map((_, i) => (
          <span key={i} className={`bubble bubble-${i}`}></span>
        ))}
      </div>

      {/* Left Text */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="flex-1 z-10 max-w-lg text-center md:text-left"
      >
        <div className="mb-4 inline-block px-3 py-1 rounded-full bg-gradient-to-r from-blue-900 to-blue-700 text-cyan-300 font-semibold">
          Track & Level Up
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Upgrade Your Skills with Interactive Learning
        </h1>
        <p className="text-muted mb-6">
          Add courses, track progress, and level up your skills with interactive dashboards & animations.
        </p>
        <button className="btn-accent">Add Course</button>
      </motion.div>

      {/* Right Glass Card */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="relative flex-1 max-w-sm glass-card p-6 mt-10 md:mt-0"
      >
        <h2 className="text-white font-bold text-xl mb-4 text-center">Your Courses</h2>
        <p className="text-muted text-sm mb-6 text-center">
          Floating icons represent active courses & achievements
        </p>
        <FloatingIcons />
      </motion.div>
    </section>
  );
};

export default Hero;