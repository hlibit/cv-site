import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTelegramPlane } from "react-icons/fa";

export const LINKS = {
  github: {
    imgComp: <FaGithub size={16} />,
    onClickLink: "https://github.com/hlibit",
  },

  linkedin: {
    imgComp: <FaLinkedinIn size={16} />,
    onClickLink: "https://www.linkedin.com/in/kushii-hlib/",
  },

  instagram: {
    imgComp: <FaInstagram size={16} />,
    onClickLink:
      "https://www.instagram.com/kushd1et?igsh=a2JrdXZwNWNqdDJ2&utm_source=qr",
  },

  telegram: {
    imgComp: <FaTelegramPlane size={16} />,
    onClickLink: "https://t.me/hlibbb",
  },
} as const;
