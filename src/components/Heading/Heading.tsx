import type React from "react";
import type { FC } from "react";

const variants = {
  h0: "text-7xl font-normal",
  h1: "text-4xl font-bold",
  h2: "text-3xl font-semibold",
  h3: "text-2xl font-semibold",
  h3Thin: "text-2xl font-lighter",
  h5: "text-xl font-medium",
  h6: "text-lg font-normal",
  h1Thin: "text-4xl font-normal",
} as const

interface HeadingProps {
  as: keyof typeof variants
  children: React.ReactNode
}


const Heading:FC<HeadingProps> = ({ as, children }) => {
  return <div className={variants[as] + " text-text-primary"}>{children}</div>;
}

export default Heading;