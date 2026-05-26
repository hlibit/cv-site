import type { FC } from "react";
import type { TechCardProps } from "./TechCard";
import TechCard from "./TechCard";
import useTip from "../../context/useTip";

export interface TechCardContainer extends TechCardProps {}

const TechCardContainer: FC<TechCardProps> = ({ data }) => {
  return (
    <useTip.Provider>
      <TechCard data={data} />
    </useTip.Provider>
  );
};

export default TechCardContainer;
