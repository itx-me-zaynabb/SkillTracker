import type { FC } from "react";

interface SkillCardProps {
  title: string;
  level: number; // 0-100
}

const SkillCard: FC<SkillCardProps> = ({ title, level }) => {
  return (
    <div className="glass-card p-4 flex flex-col items-center">
      <h3 className="text-white font-bold mb-2">{title}</h3>
      <div className="w-full bg-white/20 rounded-full h-4">
        <div
          className="bg-cyan-400 h-4 rounded-full"
          style={{ width: `${level}%` }}
        ></div>
      </div>
      <span className="text-muted mt-1 text-sm">{level}%</span>
    </div>
  );
};

export default SkillCard;