import React from "react";
import Row from "../Row";
import { GoDotFill } from "react-icons/go";

export interface SkillItemProps {
  skill: string;
}

const SkillItem: React.FC<SkillItemProps> = ({ skill }) => {
  return (
    <Row as="li" type="horizontal" className="gap-3">
      <GoDotFill className="text-text-lightGreen" size={10} />
      <div className="text-stadart text-text-primary transition-colors hover:text-text-lightGreen hover:duration-300">
        {skill}
      </div>
    </Row>
  );
};

export default SkillItem;
