import React, { useState } from "react";
import CarouselButton from "../CarouselButton";
import { MdArrowBackIosNew, MdArrowForwardIos } from "react-icons/md";
import { PROJECTS_DATA } from "../../data/data";

export interface CarouselProps {
  setProjectIndex: (index: number) => void;
  projectIndex: number;
}

const Carousel: React.FC<CarouselProps> = ({
  projectIndex,
  setProjectIndex,
}) => {
  const [imageIndex, setImageIndex] = useState(0);

  const project = PROJECTS_DATA[projectIndex];
  const lastProjectIndex = PROJECTS_DATA.length - 1;

  const forwardDisability =
    project &&
    imageIndex >= project.imageUrls.length - 1 &&
    projectIndex === lastProjectIndex;
  const backwardDisability = projectIndex === 0 && imageIndex === 0;

  const handleNextSlide = () => {
    if (!project) {
      return;
    }

    if (imageIndex < project.imageUrls.length - 1) {
      setImageIndex((index) => index + 1);
    } else {
      if (projectIndex < lastProjectIndex) {
        setImageIndex(0);
        setProjectIndex(projectIndex + 1);
      }
    }
  };

  const handlePrevSlide = () => {
    if (imageIndex > 0) {
      setImageIndex((i) => i - 1);
      return;
    }

    if (projectIndex > 0) {
      setProjectIndex(projectIndex - 1);
      const prevProject = PROJECTS_DATA[projectIndex - 1];

      if (prevProject) {
        setImageIndex(prevProject.imageUrls.length - 1);
      }
    }
  };

  const currentImgLink = project?.imageUrls[imageIndex];

  return (
    <div className="my-auto flex w-full flex-col items-center gap-4 sm:w-[90%] md:w-[50%] lg:my-0 lg:w-[60%]">
      <div className="ml-0 max-h-[380px] w-full">
        <img
          src={currentImgLink}
          className="object-cover"
          alt={`Project ${projectIndex + 1} Image`}
        />
      </div>
      <div className="ml-auto space-x-3">
        <CarouselButton
          disabled={backwardDisability}
          iconComponent={MdArrowBackIosNew}
          onClick={handlePrevSlide}
        />
        <CarouselButton
          disabled={forwardDisability ?? false}
          iconComponent={MdArrowForwardIos}
          onClick={handleNextSlide}
        />
      </div>
    </div>
  );
};

export default Carousel;
