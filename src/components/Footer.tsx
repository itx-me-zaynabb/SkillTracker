import type { FC } from "react";

const Footer: FC = () => {
  return (
    <footer id="contact" className="py-12 px-6 md:px-12 bg-[#0B1E3D]/90 text-white text-center">
      <p>© 2026 SkillTracker. Made with ❤️ by Zainab Fatima</p>
      <div className="mt-4 space-x-4">
        <a href="#" className="hover:text-cyan-400">LinkedIn</a>
        <a href="#" className="hover:text-cyan-400">GitHub</a>
        <a href="#" className="hover:text-cyan-400">Portfolio</a>
      </div>
    </footer>
  );
};

export default Footer;