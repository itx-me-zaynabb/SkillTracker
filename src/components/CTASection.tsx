import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="py-32 px-6 text-center relative overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-3xl"/>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative max-w-3xl mx-auto"
      >

        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Level Up Your Skills?
        </h2>

        <p className="text-gray-400 mb-10">
          Join thousands of developers improving their skills with real projects and AI-powered insights.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6">

          <button className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-8 py-4 rounded-xl transition">
            Start Learning
          </button>

          <button className="border border-white/20 text-white px-8 py-4 rounded-xl hover:bg-white/10 transition">
            Explore Projects
          </button>

        </div>

      </motion.div>

    </section>
  );
}