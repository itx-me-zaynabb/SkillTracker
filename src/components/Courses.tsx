import type { FC } from "react";
import SkillCard from "./SkillCard";

const courses = [
  { title: "React.js", level: 85 },
  { title: "TypeScript", level: 75 },
  { title: "TailwindCSS", level: 80 },
  { title: "Framer Motion", level: 70 },
  { title: "Node.js", level: 65 },
];

const Courses: FC = () => {
  return (
    <section id="courses" className="py-24 px-6 md:px-12 relative z-10">
      <h2 className="text-3xl font-bold text-white text-center mb-12">My Skills & Courses</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {courses.map((course, i) => (
          <SkillCard key={i} title={course.title} level={course.level} />
        ))}
      </div>
    </section>
  );
};

export default Courses;