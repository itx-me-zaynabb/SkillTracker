import type { FC } from "react";

const BackgroundBubbles: FC = () => {
  return (
    <div className="bubbles">
      {Array.from({ length: 25 }).map((_, i) => (
        <span key={i}></span>
      ))}
    </div>
  );
};

export default BackgroundBubbles;