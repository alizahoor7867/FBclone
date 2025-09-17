import { GoHome } from "react-icons/go";
import { MdOutlineOndemandVideo } from "react-icons/md";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { IoGameControllerOutline } from "react-icons/io5";

export const navbar_data = [
  {
    id: 1,
    title: 'Home',
    icon: <GoHome size={25} />,
    Link: '/home'
  },
  {
    id: 2,
    title: 'Video',
    icon: <MdOutlineOndemandVideo   size={25}/>,
    Link: '/video'
  },
  {
    id: 3,
    title: 'Marketplace',
    icon: <HiOutlineShoppingBag  size={25} />,
    Link: '/marketplace'
  },
  {
    id: 4,
    title: 'Gaming',
    icon: <IoGameControllerOutline  size={25} />,
    Link: '/gaming'
  }
];
