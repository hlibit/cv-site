import React from "react";
import type { ProjectLinksProps } from "./ProjectLinks";
import useTip from "../../context/useTip";
import ProjectLinks from "./ProjectLinks";

export interface ProjectLinksContainerProps extends ProjectLinksProps {}

const ProjectLinksContainer: React.FC<ProjectLinksProps> = (props) => {
  return (
    <useTip.Provider>
      <ProjectLinks {...props} />
    </useTip.Provider>
  );
};

export default ProjectLinksContainer;
