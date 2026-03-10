import { type FC } from "react";
import { motion } from "framer-motion";

const badges = ["🔥 7 Day Streak", "🚀 Fast Learner", "💎 Top Performer"];

const Achievements: FC = () => {
  return (
    <section className="py-24 px-6 text-center">
      <h2 className="text-3xl font-bold text-white mb-12">
        Achievements
      </h2>

      <div className="flex flex-wrap justify-center gap-6">
        {badges.map((badge, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.1, rotate: 3 }}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full shadow-lg"
          >
            {badge}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;