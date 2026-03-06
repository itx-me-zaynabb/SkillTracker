import { useState } from "react";
import { motion } from "framer-motion";

const challenges = [
  {
    title: "Build a Responsive Card",
    difficulty: "Easy",
    points: 20,
  },
  {
    title: "Create Animated Button with Framer Motion",
    difficulty: "Medium",
    points: 35,
  },
  {
    title: "API Data Fetch + Loading Skeleton",
    difficulty: "Hard",
    points: 50,
  },
];

export default function DailyChallenge() {
  const [completed, setCompleted] = useState<number[]>([]);

  const toggleComplete = (index: number) => {
    if (completed.includes(index)) {
      setCompleted(completed.filter((i) => i !== index));
    } else {
      setCompleted([...completed, index]);
    }
  };

  const progress = (completed.length / challenges.length) * 100;

  return (
    <section className="py-20 px-6 md:px-12">

      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Daily Coding Challenges
        </h2>
        <p className="text-gray-400 mt-3">
          Complete challenges to improve your frontend skills
        </p>
      </div>

      {/* Progress */}
      <div className="max-w-xl mx-auto mb-12">

        <div className="flex justify-between text-sm text-gray-300 mb-2">
          <span>Daily Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>

        <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">

          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6 }}
            className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
          />

        </div>

      </div>

      {/* Challenge Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {challenges.map((challenge, index) => {

          const isDone = completed.includes(index);

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="bg-gradient-to-br from-[#112D50] to-[#0B1E3D]
              border border-cyan-400/20
              p-6 rounded-2xl
              backdrop-blur-lg
              shadow-md
              hover:shadow-[0_0_25px_rgba(0,255,255,0.25)]
              transition"
            >

              {/* Title */}
              <h3 className="text-white text-lg font-semibold mb-2">
                {challenge.title}
              </h3>

              {/* Difficulty */}
              <p className="text-gray-400 text-sm mb-2">
                Difficulty: {challenge.difficulty}
              </p>

              {/* Points */}
              <p className="text-cyan-300 text-sm mb-6">
                Reward: {challenge.points} XP
              </p>

              {/* Button */}
              <button
                onClick={() => toggleComplete(index)}
                className={`w-full py-2 rounded-lg font-medium transition
                ${
                  isDone
                    ? "bg-green-500 text-white"
                    : "bg-cyan-500 hover:bg-cyan-400 text-black"
                }`}
              >
                {isDone ? "Completed ✓" : "Start Challenge"}
              </button>

            </motion.div>
          );
        })}
      </div>
    </section>
  );
}