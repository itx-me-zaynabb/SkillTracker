import { motion } from "framer-motion";

const users = [
  { name: "Ali", points: 980, streak: 15, badge: "🥇" },
  { name: "Sara", points: 870, streak: 12, badge: "🥈" },
  { name: "Ahmed", points: 820, streak: 10, badge: "🥉" },
  { name: "Zain", points: 760, streak: 8, badge: "⭐" },
  { name: "Hina", points: 720, streak: 7, badge: "⭐" }
];

export default function CommunityLeaderboard() {
  return (
    <section className="py-20 px-6">

      <h2 className="text-3xl font-bold text-center mb-12">
        Community Leaderboard
      </h2>

      <div className="max-w-4xl mx-auto space-y-6">

        {users.map((user, i) => (

          <motion.div
            key={i}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ scale: 1.03 }}
            className="glass-card flex items-center justify-between"
          >

            {/* Left side */}
            <div className="flex items-center gap-4">

              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="text-3xl"
              >
                {user.badge}
              </motion.div>

              <div>
                <h3 className="font-semibold text-lg">
                  {user.name}
                </h3>
                <p className="text-muted text-sm">
                  🔥 Streak: {user.streak} days
                </p>
              </div>

            </div>

            {/* Right side */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="text-cyan-400 font-bold text-lg"
            >
              {user.points} pts
            </motion.div>

          </motion.div>

        ))}

      </div>
    </section>
  );
}