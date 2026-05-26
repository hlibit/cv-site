import React from "react";

const types = {
  outlined: "rounded-3xl px-7 py-3 text-text-darkGreen border-[0.5px]",
  social: "rounded-full p-2 text-text-darkGreen border-[0.5px]",
  contained:
    "rounded-full cursor-pointer bg-background-secondary text-text-primary p-4 border-background-secondary ",
} as const;

const hoverQuery =
  "hover:duration-300 hover:text-background-primary hover:bg-text-darkGreen";

const baseQuery =
  "cursor-pointer border-text-darkGreen text-xs font-semibold uppercase tracking-widest transition-colors";

export interface ButtonProps {
  type: keyof typeof types;
  hover: boolean;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const Button: React.FC<ButtonProps> = ({
  type,
  onClick,
  hover = false,
  onMouseEnter,
  onMouseLeave,
  className,
  children,
}) => {
  const classes = [baseQuery, types[type], hover ? hoverQuery : null, className]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={classes}
    >
      {children}
    </button>
  );
};

export default Button;
