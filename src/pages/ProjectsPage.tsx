import { useState } from "react";
import OutletContainer from "../components/OutletContainer";
import Carousel from "../components/Carousel";
import ProjectLegend from "../components/ProjectLegend";

const ProjectsPage = () => {
  const [projectIndex, setProjectIndex] = useState(0);

  const handleSetProjectIndex = (index: number) => setProjectIndex(index);

  return (
    <OutletContainer className="my-auto max-w-[1000px] flex-col items-center gap-4 md:max-h-[530px] md:flex-row-reverse lg:items-start xl:gap-6">
      <Carousel
        projectIndex={projectIndex}
        setProjectIndex={handleSetProjectIndex}
      />
      <ProjectLegend projectIndex={projectIndex} />
    </OutletContainer>
  );
};

export default ProjectsPage;
