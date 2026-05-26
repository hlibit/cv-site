import React from "react";
import useDrawer from "../../useDrawer";
import { IoMdMenu } from "react-icons/io";

export interface OpenButtonProps {
  className?: string;
}

const OpenButton: React.FC<OpenButtonProps> = ({ className }) => {
  const { open } = useDrawer();
  return (
    <div
      onClick={open}
      className={`block cursor-pointer text-text-lightGreen transition-transform duration-500 hover:scale-105 ${className}`}
    >
      <IoMdMenu size={40} />
    </div>
  );
};

export default OpenButton;
