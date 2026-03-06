/* eslint-disable react-hooks/purity */
import type { FC } from "react";
import SkillCard from "./SkillProjectCard";

const skillTitles = ["React.js", "TypeScript", "Node.js", "MongoDB", "TailwindCSS"];

const Courses: FC = () => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {skillTitles.map((title, i) => (
        <SkillCard key={title} title={title} level={Math.floor(Math.random() * 100)} index={i} />
      ))}
    </section>
  );
};

export default Courses;