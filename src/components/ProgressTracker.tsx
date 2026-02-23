import type { FC } from "react";

const ProgressTracker: FC = () => {
  return (
    <section id="skills" className="py-24 px-6 md:px-12">
      <h2 className="text-3xl font-bold text-white text-center mb-12">Progress Tracker</h2>
      <p className="text-muted text-center max-w-xl mx-auto">
        Track your skill improvements over time and showcase your achievements to recruiters.
      </p>
      {/* Placeholder for charts/graphs */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card h-48 flex items-center justify-center text-white font-bold">
          📈 Skill Growth Chart
        </div>
        <div className="glass-card h-48 flex items-center justify-center text-white font-bold">
          🏆 Achievements
        </div>
      </div>
    </section>
  );
};

export default ProgressTracker;