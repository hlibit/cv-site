import type React from "react";
import type { CVDataMap, EducationData } from "../../types";
import CardsList from "../CardsList";
import EducationCard from "../CardsList/EducationCard";
import TechCard from "../TechCard";
import SkillsContainer from "../SkillsContainer";
import AboutMeContainer from "../AboutMeContainer";

type PresentationItem<T> = {
  render: (data: T) => React.ReactNode;
};

type PresentationMapType = {
  [K in keyof CVDataMap]: PresentationItem<CVDataMap[K]>;
};

export const PresentationMap: PresentationMapType = {
  education: {
    render: (data) => {
      return (
        <CardsList
          data={data}
          className="mx-auto mt-auto max-w-full grid-cols-1 md:mx-0 lg:grid-cols-2"
          render={(item) => {
            return <EducationCard key={item.id} item={item} />;
          }}
        />
      );
    },
  },
  technologies: {
    render: (data) => {
      return (
        <CardsList
          data={data}
          className="mx-auto mt-auto max-w-full grid-cols-2 md:mx-0 lg:grid-cols-4"
          render={(item) => {
            return <TechCard data={item} key={item.title} />;
          }}
        />
      );
    },
  },
  skills: {
    render: (data) => {
      return <SkillsContainer data={data} />;
    },
  },
  me: {
    render: (data) => {
      return <AboutMeContainer data={data} />;
    },
  },
};
