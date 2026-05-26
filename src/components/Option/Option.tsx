import React from "react";
import AnimatedDiv from "../AnimatedDiv";
import { createRandomDelay } from "../../utils/helpers";
import type { CVKey } from "../../types";

export interface OptionProps {
  optionKey: CVKey;
  currentOption: CVKey;
  option: string;
  onClick: (option: CVKey) => void;
}

const Option: React.FC<OptionProps> = ({
  option,
  optionKey,
  currentOption,
  onClick,
}) => {
  const isActive = currentOption === optionKey;
  return (
    <li className="text-center">
      <AnimatedDiv delay={createRandomDelay()}>
        <div
          onClick={() => onClick(optionKey)}
          className={
            "rounded-md py-4 " +
            (isActive
              ? "cursor-pointer bg-text-darkGreen text-background-secondary"
              : "cursor-pointer bg-background-secondary text-text-primary")
          }
        >
          {option}
        </div>
      </AnimatedDiv>
    </li>
  );
};

export default Option;
