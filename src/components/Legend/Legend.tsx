import React from "react";
import Row from "../Row";
import Heading from "../Heading";
import SocialLinks from "../SocialLinks";

export interface LegendProps {}

const Legend: React.FC<LegendProps> = () => {
  return (
    <Row
      type="vertical"
      className="order-2 items-center gap-2 text-center md:order-1 md:max-w-[50%] md:items-start md:text-left"
    >
      <Heading as="h6">Front-End Developer</Heading>
      <div className="text-5xl font-normal lg:text-6xl xl:text-7xl">
        Hello, I'm
      </div>
      <div className="text-5xl font-normal text-text-lightGreen lg:text-6xl xl:text-7xl">
        Hlib Mazaiev
      </div>
      <div className="mt-6 text-sm font-light leading-8 sm:max-w-[90%] md:mt-3 md:leading-6 lg:mt-5 lg:text-base lg:leading-8">
        A motivated, responsible developer who seeks to grow and create
        unforgettable, thrilling Web Games for Users!
      </div>
      <SocialLinks />
    </Row>
  );
};

export default Legend;
