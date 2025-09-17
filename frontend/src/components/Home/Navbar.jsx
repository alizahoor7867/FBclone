import React, { useState, useRef, useEffect } from 'react';
import { CiSearch } from 'react-icons/ci';
import { MdArrowBack } from "react-icons/md";
import { navbar_data } from '../../pages/Home/Data/navbardata';
import { BsGrid3X3GapFill } from "react-icons/bs";
import { RiMessengerLine } from "react-icons/ri";
import { IoMdNotificationsOutline } from "react-icons/io";
import { IoChevronDown } from "react-icons/io5";
import { FaUserCircle } from "react-icons/fa";
// NOTE: remove MUI Menu import to avoid name clash
// import Menu from '@mui/material/Menu';
import Menu1 from './rightside/Menu1';

const Navbar = () => {
  const [focuse, setfocused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const appsRef = useRef(null);

  // close menu on outside click or ESC
  useEffect(() => {
    const onClick = (e) => {
      if (appsRef.current && !appsRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onEsc = (e) => e.key === 'Escape' && setMenuOpen(false);

    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  return (
    <>
      <nav className="flex justify-between items-center relative">
        {/* left */}
        <div className={`flex gap-2 transition-all duration-300 items-center ${focuse ? 'shadow-2xl p-4 rounded-md shadow-gray-500' : ''}`}>
          <MdArrowBack size={25} className={focuse ? 'block' : 'hidden'} />
          <img src="/images/logo.png" alt="" width={40} className={`transition-all duration-300 ${focuse ? 'hidden' : ''}`} />

          <div className="flex gap-2 items-center bg-gray-100 rounded-full px-4 py-2">
            <CiSearch size={20} className="text-gray-500" />
            <input
              onFocus={() => setfocused(true)}
              onBlur={() => setfocused(false)}
              type="text"
              className="border-0 outline-0 bg-transparent placeholder:text-gray-500"
              placeholder="Search Facebook"
            />
          </div>
        </div>

        {/* center */}
        <ul className="flex gap-6 text-gray-600">
          {navbar_data?.map((item, index) => (
            <li key={index} className="px-10 relative group rounded-md cursor-pointer">
              <span className="inline-flex items-center justify-center text-[24px] leading-none group-hover:text-blue-600 transition-colors">
                {item.icon}
              </span>
              <span className="pointer-events-none absolute -bottom-1 left-1/2 h-[3px] w-10 -translate-x-1/2 bg-blue-600 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity text-xs bg-black text-white rounded-md px-2 py-1 whitespace-nowrap">
                {item.title}
              </div>
            </li>
          ))}
        </ul>

        {/* right */}
        <div className="flex items-center gap-3">
          {/* apps (toggle Menu1) */}
          <div ref={appsRef} className="relative">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="h-10 w-10 flex justify-center items-center bg-gray-100 rounded-full hover:ring-1 hover:ring-gray-300 cursor-pointer"
            >
              <BsGrid3X3GapFill size={18} className="text-black" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-3 z-50">
                <Menu1 />
              </div>
            )}
          </div>

          {/* messenger */}
          <div className="h-10 w-10 flex justify-center items-center bg-black text-white rounded-full hover:ring-1 hover:ring-gray-300 cursor-pointer">
            <RiMessengerLine size={20} />
          </div>

          {/* notifications */}
          <div className="relative h-10 w-10 flex justify-center items-center bg-gray-100 rounded-full hover:ring-1 hover:ring-gray-300 cursor-pointer">
            <IoMdNotificationsOutline size={20} className="text-black" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center">
              2
            </span>
          </div>

          {/* profile + caret */}
          <div className="flex items-center gap-1">
            <div className="h-10 w-10 rounded-full overflow-hidden cursor-pointer">
              <FaUserCircle size={40} className="text-gray-500" />
            </div>
            <IoChevronDown className="text-gray-600" />
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
