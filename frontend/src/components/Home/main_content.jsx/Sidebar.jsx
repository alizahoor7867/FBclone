import React from "react";
import { useSelector } from "react-redux";

// SVG icons
const IconProfile = () => (
  <svg className="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
    <path d="M10 10a4 4 0 100-8 4 4 0 000 8zM2 18a8 8 0 1116 0H2z" />
  </svg>
);

const IconMeta = () => (
  <svg className="h-5 w-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
  </svg>
);

const IconFriends = () => (
  <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 
             1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 
             2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 
             3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5
             c0-2.33-4.67-3.5-7-3.5zm8 
             0c-.29 0-.62.02-.97.05 1.16.84 
             1.97 1.97 1.97 3.45V19h6v-2.5
             c0-2.33-4.67-3.5-7-3.5z" />
  </svg>
);

const IconClock = () => (
  <svg className="h-5 w-5 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="2" fill="none" />
  </svg>
);

const IconBookmark = () => (
  <svg className="h-5 w-5 text-purple-500" fill="currentColor" viewBox="0 0 24 24">
    <path d="M6 4c-1 0-2 1-2 2v16l8-3 8 3V6c0-1-1-2-2-2H6z" />
  </svg>
);

const IconGroups = () => (
  <svg className="h-5 w-5 text-pink-500" fill="currentColor" viewBox="0 0 24 24">
    <circle cx="8" cy="8" r="3" />
    <circle cx="16" cy="8" r="3" />
    <path d="M2 20c0-3 4-5 6-5s6 2 6 5v1H2v-1zM12 20c0-1 .5-2 1.5-2.6
             C15 16 18 17 18 20v1h-6v-1z" />
  </svg>
);

const IconVideo = () => (
  <svg className="h-5 w-5 text-red-500" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17 10.5V6c0-1.1-.9-2-2-2H3c-1.1 0-2 .9-2 
             2v12c0 1.1.9 2 2 2h12c1.1 
             0 2-.9 2-2v-4.5l4 4v-11l-4 4z" />
  </svg>
);

const IconMarket = () => (
  <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
    <path d="M4 4h16v2H4V4zm0 4h16v12H4V8z" />
  </svg>
);

const IconChevronDown = () => (
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
    <path d="M5.25 7.5L10 12.25 14.75 7.5" />
  </svg>
);

const Row = ({ icon, label }) => (
  <div className="w-full flex items-center gap-3 rounded-xl p-2 hover:bg-gray-100 transition">
    <div className="h-9 w-9 rounded-full bg-gray-200 flex items-center justify-center">
      {icon}
    </div>
    <span className="text-sm font-medium text-gray-800 truncate">{label}</span>
  </div>
);

export default function Sidebar() {
  const { user } = useSelector((state) => state.auth); // ✅ moved inside component
    console.log(user);


const nav = [
  {
    label: `${user?.username || ""} ${user?.lastname || ""}`.trim() || "Guest User",
    icon: <IconProfile />
  },
  { label: "Meta AI", icon: <IconMeta /> },
  { label: "Friends", icon: <IconFriends /> },
  { label: "Memories", icon: <IconClock /> },
  { label: "Saved", icon: <IconBookmark /> },
  { label: "Groups", icon: <IconGroups /> },
  { label: "Video", icon: <IconVideo /> },
  { label: "Marketplace", icon: <IconMarket /> },
];


  const shortcuts = [
    { label: "UNIVERSITY OF POONCH RAWALAKOT", icon: <IconProfile /> },
    { label: "REEFER TRUCK GROUP", icon: <IconGroups /> },
    { label: "Saif Shaheed Club Mantra Kayat", icon: <IconGroups /> },
    { label: "DRY VAN AND REEFER", icon: <IconMarket /> },
    { label: "Front-end Developers - Front-end Programmers", icon: <IconFriends /> },
  ];

  return (
    <div className="w-[350px] h-screen bg-white border-r border-gray-200 overflow-y-auto [scrollbar-width:thin]">
      <div className="px-3 pt-3 pb-2">
        {nav.map((n, i) => (
          <Row key={i} icon={n.icon} label={n.label} />
        ))}

        {/* See more */}
        <Row icon={<IconChevronDown />} label="See more" />

        <div className="my-2 h-px bg-gray-200" />

        {/* Shortcuts */}
        <div className="px-2 py-1 text-xs font-semibold text-gray-500">Your shortcuts</div>
        {shortcuts.map((s, i) => (
          <Row key={i} icon={s.icon} label={s.label} />
        ))}

        {/* See more shortcuts */}
        <Row icon={<IconChevronDown />} label="See more" />
      </div>

      {/* Footer */}
      <div className="mt-auto px-3 pb-3 text-[11px] leading-4 text-gray-500">
        <div className="flex flex-wrap gap-x-2">
          <a href="#" className="hover:underline">Privacy</a>
          <span>·</span>
          <a href="#" className="hover:underline">Terms</a>
          <span>·</span>
          <a href="#" className="hover:underline">Advertising</a>
          <span>·</span>
          <a href="#" className="hover:underline">Ad Choices</a>
          <span>·</span>
          <a href="#" className="hover:underline">Cookies</a>
        </div>
      </div>
    </div>
  );
}
