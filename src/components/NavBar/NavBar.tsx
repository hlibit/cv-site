import type { FC } from "react";
import Row from "../Row";
import { ROUTES } from "../../constants";
import { NavLink } from "react-router";

interface NavBarProps {
  className: string;
  onClick?: () => void;
}

const NavBar: FC<NavBarProps> = ({ className, onClick }) => {
  return (
    <Row
      className={`gap-6 font-medium ${className}`}
      as="nav"
      type="horizontal"
    >
      {Object.entries(ROUTES).map(([to, description]) => (
        <NavLink key={to} to={to} onClick={onClick}>
          {description}
        </NavLink>
      ))}
    </Row>
  );
};

export default NavBar;
