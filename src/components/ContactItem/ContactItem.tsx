import React, { useMemo } from "react";
import Row from "../Row";
import type { ContactIconKey } from "../../types";
import { ContactIconsMap } from "../../data/icons";

export interface ContactItemProps {
  iconKey: ContactIconKey;
  href?: string;
  label: string;
  data: string;
}

const hoverStyles =
  "after:absolute after:bottom-0 after:left-0 after:bottom-[-3px] after:h-[2px] after:w-0 after:bg-text-darkGreen after:transition-all after:duration-300 hover:scale-105 hover:transition-all hover:duration-300 hover:after:w-full";

const ContactItem: React.FC<ContactItemProps> = ({
  label,
  iconKey,
  href,
  data,
}) => {
  const IconComponent = useMemo(() => ContactIconsMap[iconKey], [iconKey]);

  return (
    <Row type="horizontal" className="gap-6">
      <Row
        type="horizontal"
        className="h-12 w-12 justify-center rounded-md bg-background-secondary text-text-darkGreen sm:h-20 sm:w-20"
      >
        <IconComponent className="h-5 w-5 sm:h-8 sm:w-8" />
      </Row>
      <Row>
        <span className="text-text-dark">{label}</span>
        {href ? (
          <a
            href={href}
            rel="noopener noreferrer"
            className={`relative text-text-primary ${hoverStyles}`}
          >
            {data}
          </a>
        ) : (
          <span className={`relative text-text-primary ${hoverStyles}`}>
            {data}
          </span>
        )}
      </Row>
    </Row>
  );
};

export default ContactItem;
