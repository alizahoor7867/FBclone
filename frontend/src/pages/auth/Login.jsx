import React from "react";
import { FaPlus } from "react-icons/fa";
import Loginform from "../../components/auth/Loginform";

const Login = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div className="space-y-6">
          <img
            src="https://static.xx.fbcdn.net/rsrc.php/y1/r/4lCu2zih0ca.svg"
            width={300}
            alt="Facebook"
            className="select-none"
          />
          <div>
            <h3 className="text-3xl font-semibold text-gray-800">Recent logins</h3>
            <p className="text-gray-500">Click your picture or add an account</p>
          </div>

          {/* Add account tile */}
          <button
            type="button"
            className="group h-28 w-28 rounded-2xl bg-white border border-gray-200 shadow hover:shadow-lg transition grid place-items-center"
          >
            <span className="grid place-items-center h-12 w-12 rounded-full bg-blue-600 group-hover:scale-110 transition">
              <FaPlus className="text-white" />
            </span>
            <span className="sr-only">Add account</span>
          </button>
        </div>

        {/* Right */}
          <Loginform />
      </div>
    </div>
  );
};

export default Login;
