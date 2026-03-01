import { FC } from "react";
import { motion } from "framer-motion";
import FloatingIcons from "./FloatingIcons";

const Hero: FC = () => {
  const bubbles = Array.from({ length: 25 });

  return (
    <section className="relative h-screen flex flex-col md:flex-row items-center justify-between px-6 overflow-hidden perspective-[1200px]">
      
      {/* Background Bubbles */}
      <div className="bubbles">
        {bubbles.map((_, i) => (
          <span key={i} className={`bubble bubble-${i}`}></span>
        ))}
      </div>

      {/* Left Text */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.2 },
          },
        }}
        className="flex-1 z-10 max-w-lg text-center md:text-left"
      >
        {/* Badge */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: -20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          className="mb-4 inline-block px-3 py-1 rounded-full bg-gradient-to-r from-blue-900 to-blue-700 text-cyan-300 font-semibold shadow-lg"
        >
          Track & Level Up
        </motion.div>

        {/* 3D Animated Heading */}
        <motion.h1
          variants={{
            hidden: { opacity: 0, y: 60, rotateX: 20 },
            visible: { opacity: 1, y: 0, rotateX: 0 },
          }}
          transition={{ duration: 1, ease: "easeOut" }}
          whileHover={{
            rotateX: 5,
            rotateY: -5,
            scale: 1.02,
          }}
          className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight transition-transform duration-300"
          style={{ transformStyle: "preserve-3d" }}
        >
          Upgrade Your Skills with{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]">
            Interactive Learning
          </span>
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.02 }}
          className="text-muted mb-6 text-lg transition-all duration-300"
        >
          Add courses, track progress, and level up your skills with interactive dashboards & animations.
        </motion.p>

        {/* Magnetic Button */}
        <motion.button
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          whileHover={{
            scale: 1.08,
            rotateX: 8,
            rotateY: -8,
            boxShadow: "0px 15px 40px rgba(34,211,238,0.5)",
          }}
          whileTap={{ scale: 0.95 }}
          className="btn-accent transition-all duration-300"
          style={{ transformStyle: "preserve-3d" }}
        >
          Add Course
        </motion.button>
      </motion.div>

      {/* Right Glass Card */}
      <motion.div
        initial={{ opacity: 0, x: 50, rotateY: 10 }}
        animate={{ opacity: 1, x: 0, rotateY: 0 }}
        transition={{ duration: 1 }}
        whileHover={{
          rotateY: -6,
          rotateX: 6,
          scale: 1.03,
        }}
        className="relative flex-1 max-w-sm h-[340px] md:h-[360px] glass-card p-6 mt-10 md:mt-0 transition-transform duration-300"
        style={{ transformStyle: "preserve-3d" }}
      >
        <h2 className="text-white font-bold text-xl mb-4 text-center">
          Your Courses
        </h2>

        <p className="text-muted text-sm mb-6 text-center">
          Floating icons represent active courses & achievements
        </p>

        <FloatingIcons />
      </motion.div>
    </section>
  );
};

export default Hero;