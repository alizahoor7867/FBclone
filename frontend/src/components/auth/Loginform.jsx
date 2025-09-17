import React, { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa6";

const Loginform = () => {
  const [formfield, setformfield] = useState({ email: "", password: "" });
  const [showEye, setShowEye] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const { email, password } = formfield;

  const handleChange = (e) =>
    setformfield({ ...formfield, [e.target.name]: e.target.value });

  useEffect(() => setShowEye(password.length > 0), [password]);

  const floatLabel =
    "pointer-events-none absolute left-4 bg-white px-1 text-gray-400 transition-all duration-200 " +
    // float when focused
    "peer-focus:-top-2 peer-focus:text-xs peer-focus:text-blue-600 " +
    // keep floated when has value (fixes your issue)
    "peer-[&:not(:placeholder-shown)]:-top-2 peer-[&:not(:placeholder-shown)]:text-xs";

  return (
    <div className="w-full max-w-md mx-auto rounded-2xl border border-gray-200 bg-white p-6 shadow-xl">
      <h2 className="mb-1 text-2xl font-semibold text-gray-800">
        <img
          src="https://static.xx.fbcdn.net/rsrc.php/y1/r/4lCu2zih0ca.svg"
          width={300}
          alt="Facebook"
          className="select-none"
        />
      </h2>
      <p className="mb-6 text-sm text-gray-500">Sign in to continue</p>

      <form className="space-y-4">
        {/* Email */}
        <div className="relative">
          <input
            name="email"
            value={email}
            onChange={handleChange}
            id="email"
            type="email"
            placeholder="Email address"
            autoComplete="email"
            className="peer w-full rounded-xl border border-gray-300 bg-gray-50/50 p-4 pr-12 text-gray-900 placeholder-transparent outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          />
          <label htmlFor="email" className={`${floatLabel} top-1/2 -translate-y-1/2`}>
            Email address
          </label>
        </div>

        {/* Password */}
        <div className="relative">
          <input
            name="password"
            id="password"
            type={showPass ? "text" : "password"}
            value={password}
            onChange={handleChange}
            placeholder="Password"
            autoComplete="current-password"
            className="peer w-full rounded-xl border border-gray-300 bg-gray-50/50 p-4 pr-12 text-gray-900 placeholder-transparent outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          />

          {/* Toggle */}
          {showEye && (
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              aria-label={showPass ? "Hide password" : "Show password"}
            >
              {showPass ? <FaEye size={20} /> : <FaEyeSlash size={20} />}
            </button>
          )}

          <label htmlFor="password" className={`${floatLabel} top-1/2 -translate-y-1/2`}>
            Password
          </label>
        </div>

        {/* Row: remember + forgot */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            Remember me
          </label>
          <Link to="/forgot" className="text-blue-500 hover:underline">
            Forgotten Password
          </Link>
        </div>

        {/* Submit */}
        <Button variant="contained" type="submit" fullWidth className="my-2">
          LOGIN
        </Button>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <span className="h-px w-full bg-gray-200" />
          <span className="text-xs text-gray-400">or</span>
          <span className="h-px w-full bg-gray-200" />
        </div>

        {/* Alt action */}
        <Link to={"/register"}>
          <Button
            variant="contained"
            fullWidth
            style={{ background: "#42B72A" }}
            className="rounded-xl"
          >
            Create an Account
          </Button>
        </Link>
      </form>
    </div>
  );
};

export default Loginform;
