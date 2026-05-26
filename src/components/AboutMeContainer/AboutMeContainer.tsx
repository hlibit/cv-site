import React from "react";
import AboutMeItem from "../AboutMeItem";
import type { MeData } from "../../types";

export interface AboutMeContainerProps {
  data: MeData[];
}

const AboutMeContainer: React.FC<AboutMeContainerProps> = ({ data }) => {
  return (
    <div className="mt-auto flex max-h-full w-full max-w-[600px] flex-col gap-6 overflow-auto">
      <div className="text-sm font-normal leading-7 tracking-wider text-text-primary">
        I have dedicated many years to learning and self-improvement. At
        university I learned discipline and responsibility.Four years of
        continuous learning, including two years of commercial experience,
        reflect my dedication and commitment to software development. I see
        myself in ther IGaming industry I will certainly achieve high results.
      </div>
      <div className="grid grid-cols-1 grid-rows-6 gap-1 sm:gap-4 md:grid-rows-3 lg:grid-cols-2">
        {data.map((item) => (
          <AboutMeItem key={item.label} data={item} />
        ))}
      </div>
    </div>
  );
};

export default AboutMeContainer;
