import React from "react";
import AnimatedDiv from "../AnimatedDiv";
import Row from "../Row";
import { PROJECTS_DATA } from "../../data/data";
import { niceNumber } from "../../utils/helpers";
import Heading from "../Heading";
import ProjectLinks from "../ProjectLinks";

export interface ProjectLegendProps {
  projectIndex: number;
}

const ProjectLegend: React.FC<ProjectLegendProps> = ({ projectIndex }) => {
  const normalizedIndex = niceNumber(projectIndex);

  const project = PROJECTS_DATA[projectIndex];

  if (!project) {
    return null;
  }

  const { techStack, description, title, links } = project;

  return (
    <AnimatedDiv delay={0.6} className="sm:w-[90%] md:w-[50%] lg:w-[40%]">
      <Row className="gap-2 md:gap-4 lg:gap-4">
        <div
          className="font-mono text-6xl font-extrabold leading-none tracking-tight text-transparent lg:text-7xl"
          style={{
            WebkitTextStroke: "1px white",
          }}
        >
          {normalizedIndex}
        </div>

        <Heading as="h1">{title}</Heading>
        <div className="text-sm font-normal leading-6 tracking-wider text-text-dark">
          {description}
        </div>
        <div className="font-lighter max-h-[96px] overflow-auto text-xl text-text-darkGreen lg:text-2xl">
          {techStack}
        </div>
      </Row>
      <ProjectLinks links={links} />
    </AnimatedDiv>
  );
};

export default ProjectLegend;
