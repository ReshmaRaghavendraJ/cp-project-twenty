import axios from "axios";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";

export default function Tenderregister() {
  const [name, setName] = useState("");
  const [emailid, setEmailid] = useState("");
  const [address, setAddress] = useState("");
  const [phoneno, setPhoneno] = useState("");
  const [tenderscompanylist, setTendercompanylist] = useState([]);

  const stafsid = sessionStorage.getItem("stafsid");

  useEffect(() => {
    gettendercompanies();
  }, []);

  function tenderregistercompanies() {
    const obj = { name, phoneno, address, emailid };

    axios
      .post(`http://localhost:8080/tenderregistercompanies/${stafsid}`, obj)
      .then((res) => {
        toast.success(res.data);
        gettendercompanies();
        clearAll();
      })
      .catch((err) => toast.error(err.response?.data));
  }

  function clearAll() {
    setAddress("");
    setEmailid("");
    setPhoneno("");
    setName("");
  }

  function gettendercompanies() {
    axios
      .get(`http://localhost:8080/gettendercompanies/${stafsid}`)
      .then((res) => setTendercompanylist(res.data))
      .catch((err) => toast.error(err.response?.data));
  }

  return (
    <div className="p-6 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 min-h-screen">
      {/* Form Section */}
      <div className="max-w-xl mx-auto bg-white shadow-xl rounded-2xl p-8 mb-10 border border-gray-200">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
          Add Tender Register Company
        </h1>

        {/* Tender Company Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Tender Company Name
            </label>
            <input
              type="text"
              onChange={(e) => setName(e.target.value)}
              value={name}
              className="w-full border border-gray-300 rounded-lg py-2 px-3 mb-4 focus:ring-2 focus:ring-purple-400"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Email ID
            </label>
            <input
              type="email"
              onChange={(e) => setEmailid(e.target.value)}
              value={emailid}
              className="w-full border border-gray-300 rounded-lg py-2 px-3 mb-4 focus:ring-2 focus:ring-purple-400"
            />
          </div>
        </div>

        <label className="block text-gray-700 font-medium mb-2">Address</label>
        <input
          type="text"
          onChange={(e) => setAddress(e.target.value)}
          value={address}
          className="w-full border border-gray-300 rounded-lg py-2 px-3 mb-4 focus:ring-2 focus:ring-purple-400"
        />

        <label className="block text-gray-700 font-medium mb-2">
          Phone Number
        </label>
        <input
          type="text"
          onChange={(e) => setPhoneno(e.target.value)}
          value={phoneno}
          className="w-full border border-gray-300 rounded-lg py-2 px-3 mb-4 focus:ring-2 focus:ring-purple-400"
        />

        <button
          type="button"
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all text-white font-semibold rounded-lg py-3 shadow-lg"
          onClick={tenderregistercompanies}
        >
          Register
        </button>
      </div>

      {/* Table Section */}
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-2xl p-6 border border-gray-200">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
          List of Tender Companies
        </h1>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden text-sm">
            <thead className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Tendercompany Id</th>
                <th className="py-3 px-4 text-left">Company Name</th>
                <th className="py-3 px-4 text-left">Address</th>
                <th className="py-3 px-4 text-left">Emailid</th>
                <th className="py-3 px-4 text-left">Phone No</th>
              </tr>
            </thead>
            <tbody>
              {tenderscompanylist.map((item, index) => (
                <tr
                  key={item.tendercompanyid}
                  className={`${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-purple-50 transition-all`}
                >
                  <td className="py-2 px-4">{item.tendercompanyid}</td>
                  <td className="py-2 px-4">{item.name}</td>
                  <td className="py-2 px-4">{item.address}</td>
                  <td className="py-2 px-4">{item.emailid}</td>
                  <td className="py-2 px-4">{item.phoneno}</td>
                </tr>
              ))}
              {tenderscompanylist.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-4 text-gray-500 italic"
                  >
                    No Tendercompany found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
