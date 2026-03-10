import type { FC } from "react";

const activities = [
  "Completed React Hooks module",
  "Started TypeScript course",
  "Reached 80% in Node.js",
];

const ActivityTimeline: FC = () => {
  return (
    <section className="py-24 px-6">
      <h2 className="text-3xl font-bold text-white text-center mb-12">
        Recent Activity
      </h2>

      <div className="max-w-3xl mx-auto space-y-6">
        {activities.map((item, i) => (
          <div
            key={i}
            className="glass-card p-6 rounded-xl border-l-4 border-cyan-400"
          >
            <p className="text-gray-300">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ActivityTimeline;