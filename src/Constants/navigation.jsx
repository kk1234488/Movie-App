import { TiHome } from "react-icons/ti";
import { LuTvMinimalPlay } from "react-icons/lu";
import { BiCameraMovie } from "react-icons/bi";
import { FiSearch } from "react-icons/fi";

export const navigation = [
  {
    label: "Tv Shows",
    href: "tv",
    icon: <LuTvMinimalPlay size={30} />,
  },
  {
    label: "Movies",
    href: "movie",
    icon: <BiCameraMovie size={30} />,
  },
];

export const mobileNavigation = [
  {
    label: "Home",
    href: "/",
    icon: <TiHome size={30} />,
  },
  ...navigation,
  {
    label: "/search",
    href: "/search",
    icon: <FiSearch size={30} />,
  },
];
