import React from "react";
import Row from "../Row";
import { FaFeather } from "react-icons/fa";
import Heading from "../Heading";
import type { SkillsData } from "../../types";
import { GiMuscleUp } from "react-icons/gi";
import SkillItem from "../SkillItem";

export interface SkillsContainerProps {
  data: SkillsData;
}

const SkillsContainer: React.FC<SkillsContainerProps> = ({
  data: { soft, hard },
}) => {
  return (
    <div className="mt-4 flex flex-col gap-10 overflow-auto md:flex-row md:gap-4">
      <div className="mx-auto md:w-[50%]">
        <Row type="horizontal" className="mb-7 gap-4">
          <FaFeather size={20} className="text-text-darkGreen" />
          <Heading as="h3">Soft-Skills</Heading>
        </Row>
        <Row as="ul" className="gap-3">
          {soft.map((skill) => {
            return <SkillItem key={skill} skill={skill} />;
          })}
        </Row>
      </div>
      <div className="mx-auto md:w-[50%]">
        <Row type="horizontal" className="mb-7 gap-4">
          <GiMuscleUp size={20} className="text-text-darkGreen" />
          <Heading as="h3">Hard-Skills</Heading>
        </Row>
        <Row as="ul" className="gap-3">
          {hard.map((skill) => {
            return <SkillItem key={skill} skill={skill} />;
          })}
        </Row>
      </div>
    </div>
  );
};

export default SkillsContainer;
