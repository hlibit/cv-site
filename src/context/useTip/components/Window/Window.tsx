import React from "react";
import useTip from "../../useTip";

export interface WindowProps {
  id: string;
  itemTitle: string;
  topClassname?: string;
}

const Window: React.FC<WindowProps> = ({ id, itemTitle, topClassname }) => {
  const { activeTip } = useTip();
  const isActive = activeTip === id;

  return (
    <div
      className={
        "absolute left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-text-primary px-4 py-[2px] text-center text-xs text-background-secondary opacity-0 transition-opacity duration-500 " +
        (isActive ? " opacity-100" : "") +
        topClassname
      }
    >
      {itemTitle}
    </div>
  );
};

export default Window;
