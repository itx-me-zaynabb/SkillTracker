import { useState } from "react";
import { motion } from "framer-motion";

export default function CTASection() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleSubmit = () => {
    if (!email) return;
    setJoined(true);
  };

  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        <div className="w-[500px] h-[500px] bg-cyan-500/20 blur-[160px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="
        relative
        max-w-4xl
        mx-auto
        text-center
        bg-gradient-to-br
        from-[#112D50]
        to-[#0B1E3D]
        border border-cyan-400/20
        rounded-3xl
        p-10 md:p-14
        backdrop-blur-lg
        shadow-[0_0_40px_rgba(0,255,255,0.15)]
        "
      >

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to Level Up Your Skills?
        </h2>

        {/* Subtitle */}
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">
          Join the learning journey and start building real frontend projects
          that recruiters love.
        </p>

        {/* Input + Button */}
        {!joined ? (
          <div className="flex flex-col sm:flex-row gap-4 justify-center">

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
              px-4 py-3
              rounded-xl
              bg-white/10
              border border-white/10
              text-white
              outline-none
              focus:border-cyan-400
              w-full sm:w-auto
              "
            />

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSubmit}
              className="
              px-6 py-3
              rounded-xl
              bg-gradient-to-r
              from-cyan-400
              to-blue-500
              text-black
              font-semibold
              shadow-lg
              hover:shadow-[0_0_25px_rgba(0,255,255,0.4)]
              transition
              "
            >
              Join Now
            </motion.button>

          </div>
        ) : (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-green-400 font-semibold text-lg"
          >
            🎉 Welcome! You're now part of the journey.
          </motion.div>
        )}

      </motion.div>
    </section>
  );
}