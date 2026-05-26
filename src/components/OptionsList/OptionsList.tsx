import React from "react";
import Row from "../Row";
import { CV_DATA } from "../../data/data";
import type { OptionProps } from "../Option/Option";
import Option from "../Option/Option";
import { typedEntries } from "../../utils/typedKeys";

export interface OptionsListProps
  extends Omit<OptionProps, "option" | "optionKey"> {}

const OptionsList: React.FC<OptionsListProps> = (props) => {
  const options = typedEntries(CV_DATA);

  return (
    <Row
      as="ul"
      className="mx-auto w-[300px] gap-6 sm:w-[360px] md:mx-0 md:w-full xl:w-full"
    >
      {options.map(([key, { title }]) => {
        return <Option key={key} optionKey={key} option={title} {...props} />;
      })}
    </Row>
  );
};

export default OptionsList;
