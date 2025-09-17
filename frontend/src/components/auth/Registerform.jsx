import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { CiWarning } from "react-icons/ci";
import { ClockLoader } from "react-spinners";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { RegisterUserData, userReset } from "../../features/Users/UserSlice";

const Registerform = () => {
  const [form, setForm] = useState({
    username: "",
    lastname: "",
    day: "21",
    month: "Mar",
    year: new Date().getFullYear().toString(),
    gender: "",
    email: "",
    password: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [error, seterror] = useState(false);

  const { user, userLoading, userError, userSuccess, userMessage } = useSelector(
    (state) => state.auth
  );

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const days = useMemo(() => Array.from({ length: 31 }, (_, i) => `${i + 1}`), []);
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const years = useMemo(() => {
    const cur = new Date().getFullYear();
    const arr = [];
    for (let y = cur; y >= 1905; y--) arr.push(`${y}`);
    return arr;
  }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleblur = (name) => {
    if (!String(form[name] ?? "").trim()) seterror(name);
    else if (error === name) seterror(false);
  };

  useEffect(() => {
    if (userError) {
      toast.error(userMessage);
      dispatch(userReset());
    }
    if (userSuccess) {
      toast.success(userMessage || "Account created successfully!");
      navigate("/otp");
      dispatch(userReset());
    }
  }, [userError, userSuccess, userMessage, dispatch, navigate]);

  const inputClass =
    "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500";

  const handSignUp = (e) => {
    e.preventDefault();
    dispatch(RegisterUserData({ ...form }));
    };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="rounded-xl border border-gray-200 bg-white shadow-md">
        <div className="px-4 pt-4">
          <h1 className="text-2xl font-semibold text-gray-900">Create a new account</h1>
          <p className="mt-1 text-sm text-gray-500">It&apos;s quick and easy</p>
        </div>
        <div className="mt-3 h-px w-full bg-gray-200" />

        <form className="p-4 space-y-3" onSubmit={handSignUp}>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative">
              <input
                onBlur={() => handleblur("username")}
                name="username"
                value={form.username}
                onChange={onChange}
                type="text"
                placeholder="First name"
                className={`${inputClass} pl-10`}
                autoComplete="given-name"
              />
              {error === "username" && (
                <CiWarning className="absolute left-3 top-1/2 -translate-y-1/2 text-red-500" size={18} />
              )}
            </div>

            <div className="relative">
              <input
                onBlur={() => handleblur("lastname")}
                name="lastname"
                value={form.lastname}
                onChange={onChange}
                type="text"
                placeholder="Surname"
                className={`${inputClass} pr-10`}
                autoComplete="family-name"
              />
              {error === "lastname" && (
                <CiWarning className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500" size={18} />
              )}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">Date of birth</label>
            <div className="grid grid-cols-3 gap-3">
              <select name="day" value={form.day} onChange={onChange} className={inputClass}>
                {days.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <select name="month" value={form.month} onChange={onChange} className={inputClass}>
                {months.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <select name="year" value={form.year} onChange={onChange} className={inputClass}>
                {years.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">Gender</label>
            <div className="grid grid-cols-3 gap-3">
              {["Female", "Male", "Custom"].map((g) => (
                <label
                  key={g}
                  className="flex items-center justify-between rounded-md border border-gray-300 px-3 py-2 text-sm"
                >
                  <span>{g}</span>
                  <input
                    type="radio"
                    name="gender"
                    value={g}
                    checked={form.gender === g}
                    onChange={onChange}
                    className="h-4 w-4"
                  />
                </label>
              ))}
            </div>
          </div>

          <input
            name="email"
            value={form.email}
            onChange={onChange}
            type="text"
            placeholder="Mobile number or email address"
            className={inputClass}
            autoComplete="email"
          />

          <div className="relative">
            <input
              name="password"
              value={form.password}
              onChange={onChange}
              type={showPass ? "text" : "password"}
              placeholder="New password"
              className={`${inputClass} pr-10`}
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              aria-label={showPass ? "Hide password" : "Show password"}
            >
              {showPass ? <FaEye size={18} /> : <FaEyeSlash size={18} />}
            </button>
          </div>

          <button
            disabled={userLoading}
            type="submit"
            className="mt-1 w-full rounded-md bg-[#42B72A] py-2 text-white font-semibold hover:brightness-95"
          >
            {userLoading ? (
              <div className="flex justify-center">
                <ClockLoader size={25} color="#fff" />
              </div>
            ) : (
              "SignUp"
            )}
          </button>

          <div className="text-center">
            <Link to="/" className="inline-block py-2 text-blue-600 hover:underline">
              Already have an account?
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registerform;
