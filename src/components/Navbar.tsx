import type { FC } from "react";
import { motion } from "framer-motion";
import { useTheme } from "./context/ThemeContext";

const Navbar: FC = () => {

  const { dark, toggleTheme } = useTheme();

  return (

    <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-white/70 dark:bg-[#0B1E3D]/80 border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 md:px-12 h-[70px] flex items-center justify-between">

        {/* Logo */}

        <motion.h1
          whileHover={{ scale: 1.05 }}
          className="text-xl md:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          SkillTracker
        </motion.h1>

        {/* Links */}

        <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-700 dark:text-gray-200">

          <a href="#courses" className="hover:text-cyan-400 transition">
            Courses
          </a>

          <a href="#skills" className="hover:text-cyan-400 transition">
            Skills
          </a>

          <a href="#analytics" className="hover:text-cyan-400 transition">
            Analytics
          </a>

        </div>

        {/* Theme Toggle */}

        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.1 }}
          onClick={toggleTheme}
          className="px-4 py-2 rounded-xl text-sm font-medium bg-cyan-500 text-white shadow-lg"
        >
          {dark ? "☀ Light" : "🌙 Dark"}
        </motion.button>

      </div>

    </nav>
  );
};

export default Navbar;