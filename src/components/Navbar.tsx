import type { FC } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

const Navbar: FC = () => {

  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: "Home", path: "/" },
    { name: "Learning", path: "/learning" },
    { name: "Analytics", path: "/analytics" },
    { name: "Community", path: "/community" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/60 dark:bg-[#0B1E3D]/80 border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 md:px-12 h-[70px] flex items-center justify-between">

        {/* Logo */}

        <motion.h1
          whileHover={{ scale: 1.08 }}
          className="text-xl md:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent cursor-pointer"
        >
          SkillTracker
        </motion.h1>

        {/* Desktop Links */}

        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">

          {links.map((link) => {

            const active = location.pathname === link.path;

            return (
              <Link
                key={link.name}
                to={link.path}
                className="relative text-gray-700 dark:text-gray-200 hover:text-cyan-400 transition"
              >

                {link.name}

                {active && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-2 left-0 right-0 h-[2px] bg-cyan-400 rounded"
                  />
                )}

              </Link>
            );
          })}
        </div>

        {/* Mobile Button */}

        <motion.button
          whileTap={{ scale: 0.9 }}
          className="md:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </motion.button>

      </div>

      {/* Mobile Menu */}

      <AnimatePresence>

        {menuOpen && (

          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="md:hidden bg-[#0B1E3D] border-t border-white/10"
          >

            <div className="flex flex-col items-center py-6 space-y-6">

              {links.map((link) => (

                <motion.div
                  key={link.name}
                  whileHover={{ scale: 1.1 }}
                >
                  <Link
                    to={link.path}
                    className="text-gray-200 hover:text-cyan-400 text-lg"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>

              ))}

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </nav>
  );
};

export default Navbar;