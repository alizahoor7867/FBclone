import React from "react";
import { CiSearch } from "react-icons/ci";
import { FaUserFriends } from "react-icons/fa";
import { MdEvent, MdGroups, MdOutlineVideoLibrary } from "react-icons/md";
import { RiNewspaperLine } from "react-icons/ri";
import { TbGridDots } from "react-icons/tb";
import { IoGameControllerOutline } from "react-icons/io5";
import { BsFilePost } from "react-icons/bs";

const Menu1 = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-4 w-[680px] max-w-[90vw]">
      <h2 className="text-2xl font-semibold mb-4">Menu</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* LEFT COLUMN */}
        <div className="md:col-span-2">
          {/* Search */}
          <div className="flex items-center bg-gray-100 rounded-full px-3 py-2 mb-4">
            <CiSearch size={20} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search menu"
              className="bg-transparent border-0 outline-0 px-2 text-sm w-full"
            />
          </div>

          {/* Social */}
          <h3 className="font-semibold text-gray-700 mb-2">Social</h3>
          <MenuItem icon={<MdEvent size={20} className="text-pink-500" />} title="Events" desc="Organize or find events and other things to do online and nearby." />
          <MenuItem icon={<FaUserFriends size={20} className="text-blue-500" />} title="Friends" desc="Search for friends or people you may know." />
          <MenuItem icon={<MdGroups size={20} className="text-blue-500" />} title="Groups" desc="Connect with people who share your interests." />
          <MenuItem icon={<RiNewspaperLine size={20} className="text-blue-500" />} title="News Feed" desc="See relevant posts from people and Pages you follow." />
          <MenuItem icon={<TbGridDots size={20} className="text-blue-500" />} title="Feeds" desc="See the most recent posts from your friends, groups, Pages and more." />
          <MenuItem icon={<TbGridDots size={20} className="text-orange-500" />} title="Pages" desc="Discover and connect with businesses on Facebook." />

          <hr className="my-3" />

          {/* Entertainment */}
          <h3 className="font-semibold text-gray-700 mb-2">Entertainment</h3>
          <MenuItem icon={<MdOutlineVideoLibrary size={20} className="text-blue-500" />} title="Gaming Video" desc="Watch and connect with your favorite games and streamers." />
          <MenuItem icon={<IoGameControllerOutline size={20} className="text-blue-500" />} title="Play games" desc="Play your favorite games." />
          <MenuItem icon={<MdOutlineVideoLibrary size={20} className="text-green-500" />} title="Video" desc="A Reels destination personalized to your interests and connections." />
        </div>

        {/* RIGHT COLUMN */}
        <div>
          <h3 className="font-semibold text-gray-700 mb-4">Create</h3>
          <CreateItem icon={<BsFilePost size={18} />} title="Post" />
          <CreateItem icon={<BsFilePost size={18} />} title="Story" />
          <CreateItem icon={<BsFilePost size={18} />} title="Reel" />
          <CreateItem icon={<BsFilePost size={18} />} title="Life event" />
          <hr className="my-2" />
          <CreateItem icon={<BsFilePost size={18} />} title="Page" />
          <CreateItem icon={<BsFilePost size={18} />} title="Ad" />
          <CreateItem icon={<BsFilePost size={18} />} title="Group" />
          <CreateItem icon={<BsFilePost size={18} />} title="Event" />
          <CreateItem icon={<BsFilePost size={18} />} title="Marketplace listing" />
        </div>
      </div>
    </div>
  );
};

const MenuItem = ({ icon, title, desc }) => (
  <div className="flex gap-3 py-2 hover:bg-gray-50 rounded-lg p-2 cursor-pointer">
    <div className="flex-shrink-0">{icon}</div>
    <div>
      <p className="text-sm font-medium">{title}</p>
      <p className="text-xs text-gray-500">{desc}</p>
    </div>
  </div>
);

const CreateItem = ({ icon, title }) => (
  <div className="flex items-center gap-3 py-2 hover:bg-gray-50 rounded-lg p-2 cursor-pointer">
    {icon}
    <span className="text-sm">{title}</span>
  </div>
);

export default Menu1;
