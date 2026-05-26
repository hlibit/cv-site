import React from "react";
import type { TechData } from "../../types";
import useTip, { Tip } from "../../context/useTip";

export interface TechCardProps {
  data: TechData;
}

const TechCard: React.FC<TechCardProps> = ({
  data: { title, imageElement },
}) => {
  const { open, close } = useTip();

  return (
    <div className="relative">
      <div
        className="flex justify-center rounded-lg bg-background-secondary p-[26px] text-text-primary transition-colors hover:text-text-lightGreen hover:duration-300"
        onMouseEnter={() => open(title)}
        onMouseLeave={close}
      >
        {imageElement}
      </div>

      <Tip.Window id={title} itemTitle={title} topClassname=" top-[4px]" />
    </div>
  );
};

export default TechCard;
