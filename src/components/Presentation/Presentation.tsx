import { useMemo } from "react";
import Heading from "../Heading";
import { CV_DATA } from "../../data/data";
import { PresentationMap } from "./config";
import type { CVKey } from "../../types";

interface PresentationProps<K extends CVKey> {
  currentOption: K;
}

const Presentation = <K extends CVKey>({
  currentOption,
}: PresentationProps<K>) => {
  const field = CV_DATA[currentOption];

  const { title, description } = field;

  const component = useMemo(() => {
    return PresentationMap[currentOption].render(field.data);
  }, [field]);

  return (
    <div className="flex h-full flex-grow flex-col gap-10 text-center md:text-left">
      <Heading as="h1Thin">{title}</Heading>
      <div className="mx-auto max-w-[80%] text-text-dark md:mx-0">
        {description}
      </div>
      {component}
    </div>
  );
};

export default Presentation;
