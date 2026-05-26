import type { FC } from "react";
import Heading from "../Heading";
import Row from "../Row";
import { GoDotFill } from "react-icons/go";
import type { EducationData } from "../../types";

export interface EducationCardProps {
  item: EducationData;
}

const EducationCard: FC<EducationCardProps> = ({ item }) => {
  return (
    <Row
      type="vertical"
      className="gap-3 rounded-lg border-[0.5px] border-transparent bg-background-secondary p-7 text-left transition-colors hover:border-[0.5px] hover:border-text-darkGreen hover:duration-300"
    >
      <span className="text-sm text-text-lightGreen">{item.year}</span>
      <Heading as="h3Thin">{item.title}</Heading>
      <Row type="horizontal" className="gap-2">
        <GoDotFill className="text-text-lightGreen" size={10} />

        <span className="text-sm text-text-dark">{item.place}</span>
      </Row>
    </Row>
  );
};

export default EducationCard;
