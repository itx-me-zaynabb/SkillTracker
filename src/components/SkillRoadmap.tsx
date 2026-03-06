import { motion } from "framer-motion";

export default function DailyChallenge() {
  return (
    <section className="py-24 px-6 flex justify-center">

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="max-w-xl w-full bg-gradient-to-br from-cyan-500/20 to-blue-500/10 border border-white/10 backdrop-blur-xl p-10 rounded-3xl text-center shadow-lg"
      >

        <h2 className="text-3xl font-bold text-white mb-4">
          🔥 Daily Challenge
        </h2>

        <p className="text-gray-300 mb-6">
          Build a reusable React Tooltip component
        </p>

        <div className="flex justify-center gap-6 text-sm text-gray-400 mb-8">

          <span>⚡ Difficulty: Medium</span>

          <span>🏆 Reward: 120 XP</span>

          <span>⏳ 30 Minutes</span>

        </div>

        <button className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-6 py-3 rounded-xl transition">
          Start Challenge
        </button>

      </motion.div>

    </section>
  );
}