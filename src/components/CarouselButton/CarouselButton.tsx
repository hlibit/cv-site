import React from "react";

import type { IconType } from "react-icons";
import Row from "../Row";

const baseQuery =
  "h-12 w-12 cursor-pointer bg-text-darkGreen text-xs  font-semibold uppercase tracking-widest text-background-secondary transition-colors hover:scale-105  active:bg-text-lightGreen ";

const disabledQuery =
  "disabled:hover:scale-100 disabled:duration-700 disabled:bg-text-dark";

export interface CarouselButtonProps {
  disabled: boolean;
  iconComponent: IconType;
  onClick?: () => void;
}

const CarouselButton: React.FC<CarouselButtonProps> = ({
  disabled,
  iconComponent: Icon,
  onClick,
}) => {
  return (
    <button
      className={baseQuery + (disabled && disabledQuery)}
      onClick={onClick}
      disabled={disabled}
    >
      <Row className="items-center">
        <Icon size={24} />
      </Row>
    </button>
  );
};

export default CarouselButton;
