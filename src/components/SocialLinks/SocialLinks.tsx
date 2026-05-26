import React from "react";
import Row from "../Row";
import Button from "../Button";
import { moveByOuterLink } from "../../utils/helpers";
import { HiOutlineDownload } from "react-icons/hi";
import { LINKS } from "./Links";
import { typedEntries } from "../../utils/typedKeys";
import { CV_URL } from "../../data/data";

export interface SocialLinksProps {}

const SocialLinks: React.FC<SocialLinksProps> = () => {
  const links = typedEntries(LINKS);

  return (
    <div className="mt-8 flex flex-col gap-6 md:mt-4 lg:mt-7 lg:flex-row xl:mt-8">
      <Button
        type="outlined"
        hover={true}
        onClick={() => moveByOuterLink(CV_URL)}
      >
        <Row type="horizontal" className="gap-2">
          Download CV
          <span>
            <HiOutlineDownload size={20} />
          </span>
        </Row>
      </Button>
      {/* Social Links */}
      <Row type="horizontal" className="gap-6">
        {links.map(([key, { imgComp, onClickLink }]) => {
          return (
            <Button
              key={key}
              type="social"
              hover
              onClick={() => moveByOuterLink(onClickLink)}
            >
              {imgComp}
            </Button>
          );
        })}
      </Row>
    </div>
  );
};

export default SocialLinks;
