import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Addstaffs() {
  const [selecteddepartment, setSelecteddepartment] = useState("");
  const [staffname, setStaffname] = useState("");
  const [emailid, setEmailid] = useState("");
  const [address, setAddress] = useState("");
  const [phoneno, setPhoneno] = useState("");
  const [departmentlist, setDepartmentlist] = useState([]);
  const [stafflist, setStafflist] = useState([]);
  const [photo, setPhoto] = useState("");
  const [preview, setPreview] = useState(""); // for showing uploaded photo

  useEffect(() => {
    displayalldepartments();
    displayallstaffs();
  }, []);

  function displayalldepartments() {
    axios
      .get("http://localhost:8080/displayalldepartments")
      .then((res) => {
        setDepartmentlist(res.data);
      })
      .catch((err) => toast.error(err.response?.data));
  }

  function addstaffs() {
    const obj = {
      departmentid: selecteddepartment,
      staffname,
      phoneno,
      address,
      emailid,
      photo,
    };

    axios
      .post(`http://localhost:8080/addstaffs/${selecteddepartment}`, obj)
      .then((res) => {
        toast.success(res.data);
        displayallstaffs();
        clearAll();
      })
      .catch((err) => toast.error(err.response?.data));
  }

  function displayallstaffs() {
    axios
      .get("http://localhost:8080/displayallstaffs")
      .then((res) => {
        setStafflist(res.data);
      })
      .catch((err) => toast.error(err.response?.data));
  }

  function clearAll() {
    setAddress("");
    setEmailid("");
    setPhoneno("");
    setSelecteddepartment("");
    setStaffname("");
    setPhoto("");
    setPreview("");
  }

  const Image = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setPhoto(reader.result);
      setPreview(reader.result);
    };
  };

  return (
    <div className="p-6 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 min-h-screen">
      {/* Form Section */}
      <div className="max-w-xl mx-auto bg-white shadow-xl rounded-2xl p-8 mb-10 border border-gray-200">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
          Add Staff
        </h1>

        {/* Department Dropdown */}
        <label className="block text-gray-700 font-medium mb-2">
          Select Department
        </label>
        <select
          value={selecteddepartment}
          onChange={(e) => setSelecteddepartment(e.target.value)}
          className="w-full border border-gray-300 rounded-lg py-2 px-3 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          <option value="">--Choose Department--</option>
          {departmentlist.map((item) => (
            <option key={item.departmentid} value={item.departmentid}>
              {item.departmentid} - {item.department}
            </option>
          ))}
        </select>

        {/* Staff Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Staff Name
            </label>
            <input
              type="text"
              onChange={(e) => setStaffname(e.target.value)}
              value={staffname}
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

        <label className="block text-gray-700 font-medium mb-2">
          Address
        </label>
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

        {/* Photo Upload */}
        <label className="block text-gray-700 font-medium mb-2">
          Upload Photo
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={Image}
          className="w-full border border-gray-300 rounded-lg py-2 px-3 mb-4 focus:ring-2 focus:ring-purple-400"
        />
        {preview && (
          <div className="mb-4 flex justify-center">
            <img
              src={preview}
              alt="Preview"
              className="w-24 h-24 object-cover rounded-full border-2 border-purple-400 shadow-md"
            />
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all text-white font-semibold rounded-lg py-3 shadow-lg"
          onClick={addstaffs}
        >
          Add Staff +
        </button>
      </div>

      {/* Table Section */}
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-2xl p-6 border border-gray-200">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
               List of Staffs
        </h1>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden text-sm">
            <thead className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Staff Id</th>
                <th className="py-3 px-4 text-left">Category</th>
                <th className="py-3 px-4 text-left">Department</th>
                <th className="py-3 px-4 text-left">Description</th>
                <th className="py-3 px-4 text-left">Staff Name</th>
                <th className="py-3 px-4 text-left">Photo</th>
              </tr>
            </thead>
            <tbody>
              {stafflist.map((item, index) => (
                <tr
                  key={item.staffsid}
                  className={`${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-purple-50 transition-all`}
                >
                  <td className="py-2 px-4">{item.staffsid}</td>
                  <td className="py-2 px-4">
                    {item.department2?.category1?.category}
                  </td>
                  <td className="py-2 px-4">{item.department2?.department}</td>
                  <td className="py-2 px-4">{item.department2?.description}</td>
                  <td className="py-2 px-4">{item.staffname}</td>
                  <td className="py-2 px-4">
                    <img
                      src={item.photo || "https://via.placeholder.com/100"}
                      alt="pic"
                      className="w-30 h-30 object-cover rounded-full border border-gray-300 shadow"
                    />
                  </td>
                </tr>
              ))}
              {stafflist.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-4 text-gray-500 italic"
                  >
                    No staffs found.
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
