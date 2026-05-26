import { useState } from "react";
// import OptionsList from "../components/resumePageComps/OptionsList";
// import Presentation from "../components/resumePageComps/Presentation";
import Row from "../components/Row";
import Heading from "../components/Heading";
import Presentation from "../components/Presentation";
import type { CVKey } from "../types";
import OptionsList from "../components/OptionsList";

function ResumePage() {
  const [currentOption, setCurrentOption] = useState<CVKey>("me");

  const doSetCurrentOption = (option: CVKey) => setCurrentOption(option);

  return (
    <div className="mt-8 flex h-full w-full max-w-[1000px] flex-col gap-8 md:my-auto md:h-[536px] md:flex-row md:items-start lg:gap-14 xl:gap-16">
      <Row
        type="vertical"
        className="h-full max-w-full gap-10 text-center md:max-w-[40%] md:text-left lg:max-w-[30%]"
      >
        <Heading as="h1Thin">Why Me?</Heading>
        <div className="mx-auto mb-auto max-w-[80%] text-text-dark md:mx-0 md:max-w-full">
          I am devoted to development, which is my passion and what I devote
          every day to. I am the dependable support and an integral part of the
          team!
        </div>
        <OptionsList
          currentOption={currentOption}
          onClick={doSetCurrentOption}
        />
      </Row>
      <Presentation currentOption={currentOption} />
    </div>
  );
}

export default ResumePage;
