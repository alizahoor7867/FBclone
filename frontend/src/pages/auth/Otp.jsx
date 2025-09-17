import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { verifyuserOTP, userReset } from "../../features/Users/UserSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function OtpInput({ length = 4 }) {
  const [otp, setOtp] = useState(new Array(length).fill(""));
  const inputs = useRef([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ✅ must use state.auth since store.js has "auth: userReducer"
  const { user, userLoading, userSuccess, userError, userMessage } = useSelector(
    (state) => state.auth
  );

  // Handle OTP input
  const handleChange = (val, idx) => {
    if (/^\d?$/.test(val)) {
      const newOtp = [...otp];
      newOtp[idx] = val;
      setOtp(newOtp);
      if (val && idx < length - 1) inputs.current[idx + 1].focus();
    }
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace" && !otp[idx] && idx > 0) {
      inputs.current[idx - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const paste = e.clipboardData.getData("text").slice(0, length);
    if (/^\d+$/.test(paste)) {
      const newOtp = paste.split("");
      setOtp(newOtp.concat(new Array(length - newOtp.length).fill("")));
      newOtp.forEach((d, i) => (inputs.current[i].value = d));
    }
  };

  const handleSubmit = () => {
    const finalOtp = otp.join("");
    if (!user?._id) {
      toast.error("No user found. Please register again.");
      return;
    }

    const otpData = {
      otp: finalOtp,
      user_id: user._id,
    };

    dispatch(verifyuserOTP(otpData));
  };

  // ✅ useEffect to handle success/error states
  useEffect(() => {
    if (userSuccess) {
      toast.success("OTP verified successfully 🎉");
      navigate("/home"); // redirect to home
      dispatch(userReset()); // reset redux flags
    }

    if (userError) {
      toast.error(userMessage || "Invalid OTP ❌");
      dispatch(userReset());
    }
  }, [userSuccess, userError, userMessage, navigate, dispatch]);

  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <h2 className="text-2xl font-bold text-gray-800">Enter OTP</h2>
      <p className="text-gray-500">We sent a code to your email</p>

      {/* OTP Inputs */}
      <div className="flex gap-4" onPaste={handlePaste}>
        {otp.map((digit, i) => (
          <input
            key={i}
            ref={(el) => (inputs.current[i] = el)}
            type="text"
            maxLength="1"
            value={digit}
            onChange={(e) => handleChange(e.target.value, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            className="w-14 h-14 text-center text-2xl font-semibold border border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition-all"
          />
        ))}
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={otp.join("").length < length || userLoading}
        className="px-6 py-3 bg-blue-600 text-white text-lg font-medium rounded-lg shadow-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all"
      >
        {userLoading ? "Verifying..." : "Verify OTP"}
      </button>
    </div>
  );
}
