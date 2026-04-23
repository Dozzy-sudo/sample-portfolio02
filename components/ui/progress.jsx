import React from "react";

export const Progress = ({ value }) => {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-[#1b1321]">
      <div
        className="h-full rounded-full bg-[#d4af37] transition-[width] duration-300"
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
};
