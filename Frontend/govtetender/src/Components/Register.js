import { useState } from "react";
import Navbarss from "./Navbarss";
import { toast } from "react-toastify";
import axios from "axios";

export default function Register() {
  const [biddername, setBiddername] = useState("");
  const [emailid, setEmailid] = useState("");
  const [phoneno, setPhoneno] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");

  function bidderregister(e) {
    e.preventDefault();
    const obj = { biddername, address, phoneno, password, emailid };
    axios
      .post("http://localhost:8080/bidderregister", obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => toast.error(err.response?.data));
  }

  function clearAll() {
    setAddress("");
    setBiddername("");
    setEmailid("");
    setPassword("");
    setPhoneno("");
  }

  return (
    <>
      <Navbarss />
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-pink-300 via-white to-violet-600 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-10 px-4">
        <div className="w-full max-w-lg bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 sm:p-10">
          {/* Header */}
          <h1 className="text-3xl sm:text-4xl font-extrabold text-center text-violet-600 dark:text-emerald-400 mb-6">
            Bidder Registration
          </h1>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-6 text-sm sm:text-base">
            Please fill in the details below to create your account
          </p>

          {/* Form */}
          <form onSubmit={bidderregister} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Bidder Name
              </label>
              <input
                type="text"
                value={biddername}
                onChange={(e) => setBiddername(e.target.value)}
                placeholder="Enter your full name"
                className="w-full border border-emerald-400 rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your address"
                className="w-full border border-emerald-400 rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Email ID
              </label>
              <input
                type="email"
                value={emailid}
                onChange={(e) => setEmailid(e.target.value)}
                placeholder="example@mail.com"
                className="w-full border border-emerald-400 rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Phone Number
              </label>
              <input
                type="text"
                value={phoneno}
                onChange={(e) => setPhoneno(e.target.value)}
                placeholder="Enter phone number"
                className="w-full border border-emerald-400 rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter a strong password"
                className="w-full border border-emerald-400 rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="w-full bg-emerald-500 text-white font-bold py-2 rounded-lg shadow-md hover:bg-emerald-600 transition-transform transform hover:scale-105"
            >
              Register
            </button>
          </form>

          {/* Extra */}
          <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-6">
            Already have an account?{" "}
            <a href="/login" className="text-emerald-600 font-semibold hover:underline">
              Login here
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
