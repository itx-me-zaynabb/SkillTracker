/* eslint-disable @typescript-eslint/no-explicit-any */
import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
} from "framer-motion";

const projects = [
  {
    title: "AI Skill Tracker",
    difficulty: "Medium",
    time: "5 days",
    stack: ["React", "TypeScript", "Tailwind"],
    icon: "🤖"
  },
  {
    title: "Crypto Dashboard",
    difficulty: "Hard",
    time: "7 days",
    stack: ["React", "Chart.js", "API"],
    icon: "📊"
  },
  {
    title: "Animated Portfolio",
    difficulty: "Easy",
    time: "3 days",
    stack: ["React", "Framer Motion", "CSS"],
    icon: "✨"
  }
];

function Card({ project, index }: any) {

  const [flipped, setFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const smoothX = useSpring(x, { stiffness: 120, damping: 18 });
  const smoothY = useSpring(y, { stiffness: 120, damping: 18 });

  const rotateX = useTransform(smoothY, [-100, 100], [6, -6]);
  const rotateY = useTransform(smoothX, [-100, 100], [-6, 6]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {

    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const posX = e.clientX - rect.left - rect.width / 2;
    const posY = e.clientY - rect.top - rect.height / 2;

    x.set(posX);
    y.set(posY);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15 }}
      viewport={{ once: true }}
      className="w-full max-w-[320px] h-[360px]"
      style={{ perspective: 1500 }}
    >

      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{ rotateX, rotateY }}
        whileHover={{ y: -6 }}
        className="relative w-full h-full cursor-pointer rounded-3xl"
      >

        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.6 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-full h-full"
          onClick={() => setFlipped(!flipped)}
        >

          {/* FRONT */}
          <div
            className="absolute inset-0 rounded-3xl p-8
            bg-white/5 backdrop-blur-xl
            border border-white/10
            shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            style={{ backfaceVisibility: "hidden" }}
          >

            <div className="flex flex-col h-full justify-between">

              <div>

                <motion.div
                  animate={{ rotate: [0, 8, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="text-4xl mb-4"
                >
                  {project.icon}
                </motion.div>

                <h3 className="text-white text-xl font-semibold mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm">
                  ⚡ Difficulty: {project.difficulty}
                </p>

                <p className="text-gray-400 text-sm mb-4">
                  ⏳ Time: {project.time}
                </p>

              </div>

              <button className="btn-accent hover:scale-105 transition">
                View Project
              </button>

            </div>
          </div>

          {/* BACK */}
          <div
            className="absolute inset-0 rounded-3xl p-8
            bg-[#0F172A]
            border border-white/10
            shadow-[0_20px_50px_rgba(0,0,0,0.6)]
            flex flex-col justify-center"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)"
            }}
          >

            <h4 className="text-white font-semibold mb-6">
              Tech Stack
            </h4>

            <div className="flex flex-wrap gap-2">

              {project.stack.map((tech: string, i: number) => (

                <span
                  key={i}
                  className="px-3 py-1 text-sm rounded-full bg-cyan-500/20 text-cyan-300"
                >
                  {tech}
                </span>

              ))}

            </div>

          </div>

        </motion.div>

      </motion.div>

    </motion.div>
  );
}

export default function SkillProjectCards() {

  return (
    <section className="py-20 px-6">

      {/* Heading */}

      <div className="text-center mb-14">

        <h2 className="text-3xl md:text-4xl font-bold">
          Recommended Projects
        </h2>

        <p className="text-muted mt-3">
          Build real projects to improve your frontend skills
        </p>

      </div>

      {/* Cards */}

      <div
        className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-10
        max-w-6xl
        mx-auto
        justify-items-center
        "
      >

        {projects.map((project, index) => (
          <Card key={index} project={project} index={index} />
        ))}

      </div>

    </section>
  );
}