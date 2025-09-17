import React from "react";
import AddModel from "./AddModel";

const IconLiveVideo = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6 text-red-500" fill="currentColor">
    <path d="M17 10.5V6a1 1 0 0 0-1-1H3a1 1 0 0 0-1 
    1v12a1 1 0 0 0 1 1h13a1 1 0 0 0 
    1-1v-4.5l4 4v-11l-4 4z" />
  </svg>
);

const IconPhotoVideo = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6 text-green-500" fill="currentColor">
    <path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 
    2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 
    2-2zM8.5 13.5l2.5 3.01L14.5 
    12l4.5 6H5l3.5-4.5z" />
  </svg>
);

const IconFeeling = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6 text-yellow-500" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 
    12s4.48 10 10 10 10-4.48 
    10-10S17.52 2 12 2zm0 
    18c-4.41 0-8-3.59-8-8s3.59-8 
    8-8 8 3.59 8 8-3.59 8-8 
    8zm-4-6c0 2.21 2.69 4 6 
    4s6-1.79 6-4H8z" />
  </svg>
);

export default function Addpost() {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      {/* Top input */}
   
      <AddModel/>

      <div className="border-t border-gray-200 my-3" />

      {/* Action buttons */}
      <div className="flex items-center justify-between">
        <button className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 transition">
          <IconLiveVideo />
          <span className="text-sm font-medium text-gray-600">Live video</span>
        </button>
        <button className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 transition">
          <IconPhotoVideo />
          <span className="text-sm font-medium text-gray-600">Photo/video</span>
        </button>
        <button className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 transition">
          <IconFeeling />
          <span className="text-sm font-medium text-gray-600">Feeling/activity</span>
        </button>
      </div>
    </div>
  );
}
