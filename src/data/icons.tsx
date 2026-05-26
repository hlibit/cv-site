import { FaLocationDot } from "react-icons/fa6";
import type { ContactDataIconsMap } from "../types";
import { IoMail } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
import { FaJs } from "react-icons/fa";
import { FaReact } from "react-icons/fa6";
import { FaNodeJs } from "react-icons/fa";
import { FaCss3 } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaHtml5 } from "react-icons/fa";
import {
  SiMobx,
  SiPixiv,
  SiPostcss,
  SiSass,
  SiStyledcomponents,
  SiTypescript,
} from "react-icons/si";
import { SiVite } from "react-icons/si";
import { SiRedux } from "react-icons/si";
import { SiReactquery } from "react-icons/si";
import { SiMongodb } from "react-icons/si";
import { SiPostgresql } from "react-icons/si";

export const ContactIconsMap: ContactDataIconsMap = {
  FaLocationDot,
  IoMail,
  FaPhoneAlt,
};

export const TechIconsList = {
  Js: <FaJs size={90} />,
  React: <FaReact size={90} />,
  NodeJs: <FaNodeJs size={90} />,
  CSS: <FaCss3 size={90} />,
  Tailwind: <RiTailwindCssFill size={90} />,
  HTML5: <FaHtml5 size={90} />,
  Styled: <SiStyledcomponents size={90} />,
  Vite: <SiVite size={90} />,
  Redux: <SiRedux size={90} />,
  Reactquery: <SiReactquery size={90} />,
  MongoDb: <SiMongodb size={90} />,
  PostgreSql: <SiPostgresql size={90} />,
  MobX: <SiMobx size={90} />,
  TS: <SiTypescript size={90} />,
  SCSS: <SiSass size={90} />,
  Pixi: <SiPixiv size={90} />,
};
