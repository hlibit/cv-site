import React from "react";
import { motion } from "motion/react";

export interface AnimatedDivProps {
  delay: number;
  className?: string;
  children: React.ReactNode;
}

const AnimatedDiv: React.FC<AnimatedDivProps> = ({
  delay,
  className,
  children,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      className={className || ""}
      animate={{
        opacity: 1,
        transition: { delay: delay, duration: 0.4, ease: "easeIn" },
      }}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedDiv;
