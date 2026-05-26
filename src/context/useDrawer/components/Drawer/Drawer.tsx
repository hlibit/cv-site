import React, { useRef } from "react";
import useDrawer from "../../useDrawer";
import { useOutsideClick } from "../../../../hooks/useOutsideClick";
import NavBar from "../../../../components/NavBar";

export interface DrawerProps {}

const Drawer: React.FC<DrawerProps> = () => {
  const { isOpen, close } = useDrawer();

  const ref = useOutsideClick<HTMLDivElement>(close);

  if (!isOpen) return null;
  return (
    <div className="fixed left-0 top-0 z-[1000] h-[100dvh] w-[100%] bg-transparent backdrop-blur-sm transition-all duration-700">
      <div
        ref={ref}
        className="absolute right-0 top-0 z-50 flex h-[100dvh] w-[40%] flex-col items-center justify-center bg-background-secondary transition-all duration-700"
      >
        <NavBar
          className="flex-col justify-center text-text-darkGreen"
          onClick={close}
        />
      </div>
    </div>
  );
};

export default Drawer;
