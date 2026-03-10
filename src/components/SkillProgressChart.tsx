import type { FC } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "React", progress: 85 },
  { name: "TypeScript", progress: 75 },
  { name: "Node", progress: 65 },
  { name: "MongoDB", progress: 70 },
];

const SkillProgressChart: FC = () => {
  return (
    <section className="py-24 px-6">
      <h2 className="text-3xl font-bold text-center mb-12 text-black dark:text-white">
        Skill Progress Chart
      </h2>

      <div className="w-full max-w-4xl mx-auto h-[350px] bg-white dark:bg-[#0B1E3D] p-6 rounded-xl shadow-lg">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="progress" fill="#22d3ee" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default SkillProgressChart;