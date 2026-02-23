import type { FC } from "react";
import SkillCard from "./SkillCard";
import { motion } from "framer-motion";

const courses = [
  { title: "React.js", level: 85 },
  { title: "TypeScript", level: 75 },
  { title: "TailwindCSS", level: 80 },
  { title: "Framer Motion", level: 70 },
  { title: "Node.js", level: 65 },
  { title: "Nest.js", level: 60 },
  { title: "Socket.IO", level: 55 },
  { title: "API Integration", level: 70 },
  { title: "MongoDB", level: 65 },
];

const Courses: FC = () => {
  return (
    <section id="courses" className="py-24 px-6 md:px-12 relative z-10">
      <motion.h2
        className="text-3xl font-bold text-white text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        My Skills & Courses
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {courses.map((course, i) => (
          <SkillCard key={i} title={course.title} level={course.level} />
        ))}
      </div>
    </section>
  );
};

export default Courses;