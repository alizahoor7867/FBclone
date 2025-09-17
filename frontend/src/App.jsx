import React from "react";
import "/globals.css"; // ✅ use "./", not "/"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Home from "./pages/Home/Home";
import Otp from "./pages/auth/otp";

import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <Router>
      <Toaster />
      <Routes>
        {/* auth routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/otp" element={<Otp />} />


        {/* home routes */}
        <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
  );
};

export default App;
