import type { FC } from "react";
import { motion } from "framer-motion";

const Footer: FC = () => {
  const links = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/itx-me-zaynabb" },
    { name: "GitHub", href: "https://github.com/itx-me-zaynabb" },
    { name: "Portfolio", href: "https://my-portfolio-mu-one-94.vercel.app/" },
  ];

  return (
    <motion.footer
      id="contact"
      className="py-12 px-6 md:px-12 bg-[#0B1E3D]/90 text-white text-center"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <p className="text-sm md:text-base">
        © 2026 SkillTracker. Made with ❤️ by Zainab Fatima
      </p>

      <div className="mt-6 flex flex-col sm:flex-row justify-center items-center gap-4">
        {links.map((link, idx) => (
          <motion.a
            key={idx}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-cyan-400 transition-all duration-300 font-medium"
            whileHover={{ scale: 1.1 }}
          >
            {link.name}
          </motion.a>
        ))}
      </div>
    </motion.footer>
  );
};

export default Footer;