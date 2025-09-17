// AddModel.jsx
import * as React from "react";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import { useSelector } from "react-redux";

// modal container style (no border, rounded like FB)
const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "95%",
  maxWidth: 720,
  bgcolor: "background.paper",
  borderRadius: 12,
  boxShadow: 24,
  p: 0,
  overflow: "hidden",
};

// inline SVG icons (no extra deps)
const IconClose = (props) => (
  <svg viewBox="0 0 20 20" width="20" height="20" {...props}>
    <path
      fill="currentColor"
      d="M10 8.586L5.757 4.343 4.343 5.757 8.586 10l-4.243 4.243 1.414 1.414L10 11.414l4.243 4.243 1.414-1.414L11.414 10l4.243-4.243-1.414-1.414L10 8.586z"
    />
  </svg>
);
const IconFriends = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...props}>
    <path
      fill="currentColor"
      d="M16 11a3 3 0 10-3-3 3 3 0 003 3zm-8 0a3 3 0 10-3-3 3 3 0 003 3zm0 2c-2.67 0-8 1.34-8 4v2h10v-2c0-1.54.88-2.88 2.22-3.8A18.18 18.18 0 008 13zm8 0a7.52 7.52 0 00-3 .62A4.38 4.38 0 0116 17v2h8v-2c0-2.66-5.33-4-8-4z"
    />
  </svg>
);
const IconChevron = (props) => (
  <svg viewBox="0 0 20 20" width="14" height="14" {...props}>
    <path
      fill="currentColor"
      d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
    />
  </svg>
);
const IconEmoji = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...props}>
    <path
      fill="currentColor"
      d="M12 2a10 10 0 1010 10A10 10 0 0012 2zM9 10a1.5 1.5 0 11-1.5-1.5A1.5 1.5 0 019 10zm7.5-1.5A1.5 1.5 0 1115 10a1.5 1.5 0 011.5-1.5zM12 18a6 6 0 01-5.196-3h10.392A6 6 0 0112 18z"
    />
  </svg>
);
const IconPhoto = (props) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...props}>
    <path
      fill="currentColor"
      d="M21 5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2zm-9 3a2 2 0 11-2-2 2 2 0 012 2zm9 9l-5-7-4 5-2-3-6 8z"
    />
  </svg>
);
const IconTag = (props) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...props}>
    <path
      fill="currentColor"
      d="M21.41 11.58l-9-9A2 2 0 0011 2H4a2 2 0 00-2 2v7a2 2 0 00.59 1.41l9 9a2 2 0 002.82 0l7-7a2 2 0 000-2.83zM7.5 8A1.5 1.5 0 119 6.5 1.5 1.5 0 017.5 8z"
    />
  </svg>
);
const IconFeeling = (props) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...props}>
    <path
      fill="currentColor"
      d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm5 11a5 5 0 01-10 0z"
    />
  </svg>
);
const IconLocation = (props) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...props}>
    <path
      fill="currentColor"
      d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1114.5 9 2.5 2.5 0 0112 11.5z"
    />
  </svg>
);
const IconGif = (props) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...props}>
    <path
      fill="currentColor"
      d="M3 6h18v12H3zM8 10H6v4h4v-2H8zm5 4h-2v-4h2zm1-4h4v2h-2v2h-2z"
    />
  </svg>
);
const IconMore = (props) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...props}>
    <path fill="currentColor" d="M6 12a2 2 0 112-2 2 2 0 01-2 2zm5 0a2 2 0 112-2 2 2 0 01-2 2zm5 0a2 2 0 112-2 2 2 0 01-2 2z" />
  </svg>
);

export default function AddModel() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);1
  const {user} =useSelector((state)=>state.auth)

  return (
    <div>
      {/* Trigger row (your small composer) */}
      <div onClick={handleOpen} className="flex items-center gap-3 cursor-pointer">
        <img
          src="https://i.pravatar.cc/40?img=13"
          alt="Profile"
          className="h-10 w-10 rounded-full"
        />
        <input
          readOnly
placeholder={`What’s on your mind ${user?.username?.toUpperCase()}?`}
          className="flex-1 bg-gray-100 rounded-full px-4 py-2 outline-none text-gray-700 placeholder-gray-500 cursor-pointer"
        />
      </div>

      {/* Modal */}
      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          {/* Header */}
          <div className="relative border-b px-4 py-3 text-center">
            <span className="text-lg font-semibold">Create post</span>
            <button
              onClick={handleClose}
              className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
              aria-label="Close"
            >
              <IconClose className="text-gray-600" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4">
            {/* Profile + audience */}
            <div className="flex items-center gap-3">
              <img
                src="https://i.pravatar.cc/60?img=13"
                alt="Profile"
                className="h-10 w-10 rounded-full"
              />
              <div className="flex flex-col">
                <span className="text-sm font-semibold">{user?.username}</span>
                <button className="mt-1 inline-flex items-center gap-1 text-xs font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded-md">
                  <IconFriends />
                  Friends
                  <IconChevron />
                </button>
              </div>
            </div>

            {/* Composer */}
            <div className="relative mt-4">
              <textarea
                placeholder={`What's on your mind, ${user?.username}`}
                rows={5}
                className="w-full resize-none border-0 outline-none text-2xl text-gray-800 placeholder-gray-500"
              />
              {/* Aa sticker */}
              <div
                className="absolute left-0 bottom-3 h-8 w-8 rounded-lg text-white text-xs font-bold grid place-items-center"
                style={{
                  background:
                    "linear-gradient(135deg,#a855f7,#ef4444,#f59e0b,#22c55e,#3b82f6)",
                }}
              >
                Aa
              </div>
              {/* emoji button */}
              <button
                className="absolute right-1 bottom-2 h-9 w-9 rounded-full border border-gray-300 hover:bg-gray-100 flex items-center justify-center"
                aria-label="Emoji"
              >
                <IconEmoji className="text-gray-600" />
              </button>
            </div>

            {/* Add to your post */}
            <div className="mt-4 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between px-3 py-2">
                <span className="text-sm text-gray-700">Add to your post</span>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-full hover:bg-gray-100" title="Photo/video">
                    <IconPhoto className="text-green-500" />
                  </button>
                  <button className="p-2 rounded-full hover:bg-gray-100" title="Tag people">
                    <IconTag className="text-blue-500" />
                  </button>
                  <button className="p-2 rounded-full hover:bg-gray-100" title="Feeling/activity">
                    <IconFeeling className="text-yellow-500" />
                  </button>
                  <button className="p-2 rounded-full hover:bg-gray-100" title="Check in">
                    <IconLocation className="text-red-500" />
                  </button>
                  <button className="p-2 rounded-full hover:bg-gray-100" title="GIF">
                    <IconGif className="text-teal-500" />
                  </button>
                  <button className="p-2 rounded-full hover:bg-gray-100" title="More">
                    <IconMore className="text-gray-600" />
                  </button>
                </div>
              </div>
            </div>

            {/* Post button (disabled) */}
            <button
              disabled
              className="mt-3 w-full rounded-lg bg-gray-100 text-gray-400 font-semibold py-2 cursor-not-allowed"
            >
              Post
            </button>
          </div>
        </Box>
      </Modal>
    </div>
  );
}
