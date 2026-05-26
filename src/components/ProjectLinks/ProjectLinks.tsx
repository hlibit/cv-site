import React from "react";
import Row from "../Row";
import type { ProjectLinksType } from "../../types";
import { typedEntries } from "../../utils/typedKeys";
import useTip, { Tip } from "../../context/useTip";
import Button from "../Button";
import { moveByOuterLink } from "../../utils/helpers";
import { GoArrowUpRight } from "react-icons/go";
import { FaGithub } from "react-icons/fa";

export interface ProjectLinksProps {
  links: ProjectLinksType;
}

const ProjectLinks: React.FC<ProjectLinksProps> = ({ links }) => {
  const { open, close } = useTip();

  const items = typedEntries(links);

  return (
    <Row
      type="horizontal"
      className="mt-4 gap-5 border-t-[1px] border-text-dark pt-4 lg:mt-6 lg:pt-6"
    >
      {items.map(([key, value]) => {
        const btnClassame =
          value === null
            ? "bg-text-dark hover:cursor-default hover:bg-text-dark"
            : "";

        return (
          <div
            className="relative"
            key={value}
            onMouseEnter={() => open(key)}
            onMouseLeave={close}
          >
            <Button
              hover
              onClick={() => {
                if (value) {
                  moveByOuterLink(value);
                }
              }}
              type="contained"
              className={btnClassame}
            >
              {key === "github" ? (
                <FaGithub size={30} />
              ) : (
                <GoArrowUpRight size={30} />
              )}
            </Button>
            <Tip.Window
              topClassname=" top-[-26px]"
              id={key}
              itemTitle={
                key === "site"
                  ? "Live project"
                  : `${value === null ? "Private" : ""} Repository`
              }
            />
          </div>
        );
      })}
    </Row>
  );
};

export default ProjectLinks;
