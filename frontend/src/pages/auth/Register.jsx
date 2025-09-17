import React from "react";
import { FaPlus } from "react-icons/fa";
import Loginform from "../../components/auth/Loginform";
import Registerform from "../../components/auth/Registerform";

const Register = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-6xl   gap-12 items-center">
        {/* Left */}
        <div className="space-y-6">
     

          {/* Add account tile */}
        
        </div>

        {/* Right */}
          <Registerform />
      </div>
    </div>
  );
};

export default Register;
