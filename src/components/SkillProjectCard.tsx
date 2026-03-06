import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring
} from "framer-motion";

interface Project {
  title: string;
  difficulty: string;
  time: string;
  stack: string[];
  icon: string;
}

export default function SkillProjectCard({
  project,
  index
}: {
  project: Project;
  index: number;
}) {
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
      className="w-full max-w-[330px] h-[360px]"
      style={{ perspective: 1500 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{ rotateX, rotateY }}
        whileHover={{ y: -8 }}
        className="relative w-full h-full cursor-pointer"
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
            className="absolute inset-0 glass-card p-7 flex flex-col justify-between"
            style={{ backfaceVisibility: "hidden" }}
          >
            <div>
              <div className="text-4xl mb-4">
                {project.icon}
              </div>

              <h3 className="text-xl font-semibold mb-2">
                {project.title}
              </h3>

              <p className="text-muted text-sm">
                ⚡ Difficulty: {project.difficulty}
              </p>

              <p className="text-muted text-sm">
                ⏳ Time: {project.time}
              </p>
            </div>

            <button className="btn-accent mt-6">
              View Details
            </button>
          </div>

          {/* BACK */}
          <div
            className="absolute inset-0 rounded-3xl p-7
            bg-[#0F172A]
            border border-white/10
            flex flex-col justify-center"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)"
            }}
          >
            <h4 className="text-white font-semibold mb-4">
              Tech Stack
            </h4>

            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs rounded-full bg-cyan-500/20 text-cyan-300"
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