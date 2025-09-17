// src/pages/Home/Home.jsx
import React from "react";
import Navbar from "../../components/Home/Navbar";
import Sidebar from "../../components/Home/main_content.jsx/Sidebar";
import Addpost from "../../components/Home/main_content.jsx/posts/Addpost";

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="flex">
        <aside className="hidden md:block shrink-0 w-[352px] h-[calc(100vh-56px)] sticky top-[56px]">
          <Sidebar />
        </aside>
        <main className="flex-1 min-h-[calc(100vh-56px)] bg-gray-50">
          {/* Your feed / page content here */}
          <div className="max-w-3xl mx-auto p-4">
            <Addpost/>
          </div>
        </main>
      </div>
    </>
  );
};

export default Home;
