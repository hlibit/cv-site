import React from "react";
import Row from "../Row";
import { Drawer } from "../../context/useDrawer";
import Logo from "../Logo";
import NavBar from "../NavBar";

interface HeaderProps {}

const Header: React.FC<HeaderProps> = () => {
  return (
    <header className="w-full max-w-[1000px] text-white">
      <Row type="horizontal" className="mb-2 justify-between">
        <Logo />
        <NavBar className="hidden md:flex" />
        <Drawer.Button className="md:hidden" />
      </Row>
    </header>
  );
};

export default Header;
