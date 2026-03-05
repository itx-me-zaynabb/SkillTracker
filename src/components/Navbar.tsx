/* eslint-disable @typescript-eslint/no-unused-vars */
import type { FC } from "react";
import { useTheme } from "./context/ThemeContext";

const Navbar: FC = () => {
  const { dark } = useTheme();
  return (
    <nav className="w-full flex justify-between items-center py-6 px-6 md:px-12 z-50 fixed top-0 bg-[#0B1E3D]/70 backdrop-blur-md">
      <div className="text-white font-bold text-2xl">SkillTracker</div>
      <div className="space-x-6 text-white font-medium">
        <a href="#courses" className="hover:text-cyan-400 transition">Courses</a>
        <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
        <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;