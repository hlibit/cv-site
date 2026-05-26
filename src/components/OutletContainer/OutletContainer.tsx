import React from "react";

export interface OutletContainerProps {
  className?: string;
  children: React.ReactNode;
}

const OutletContainer: React.FC<OutletContainerProps> = ({
  className,
  children,
}) => {
  return <main className={`flex h-full w-full ${className}`}>{children}</main>;
};

export default OutletContainer;
