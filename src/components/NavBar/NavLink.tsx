import type { FC } from "react";
import { NavLink as RouterNavLink } from "react-router";

interface NavLink {
  to: string;
  children: React.ReactNode;
  onClick?: () => void;
}

const NavLink: FC<NavLink> = ({ to, children, onClick }) => {
  return (
    <RouterNavLink
      onClick={onClick}
      to={to}
      className={({ isActive }) =>
        isActive
          ? "border-b-2 border-text-darkGreen pb-2 text-text-darkGreen transition-colors duration-500"
          : "pb-2.5 text-text-primary"
      }
    >
      {children}
    </RouterNavLink>
  );
};

export default NavLink;
