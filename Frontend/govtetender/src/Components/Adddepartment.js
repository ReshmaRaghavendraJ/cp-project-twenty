import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Adddepartment() {
  const [categorylist, setCategorylist] = useState([]);
  const [selectedcategory, setSelectedcategory] = useState("");
  const [department, setDepartment] = useState("");
  const [description, setDescription] = useState("");
  const [departmentlist, setDepartmentlist] = useState([]);

  useEffect(() => {
    displayallcategory();
    displayalldepartments();
  }, []);

  function displayallcategory() {
    axios
      .get("http://localhost:8080/displayallcategory")
      .then((res) => {
        setCategorylist(res.data);
      })
      .catch((err) => toast.error(err.response?.data));
  }

  function adddepartment() {
    axios
      .post(`http://localhost:8080/adddepartment/${selectedcategory}`, {
        department,
        description,
      })
      .then((res) => {
        toast.success(res.data);
        displayalldepartments();
        clearAll();
      })
      .catch((err) => toast.error(err.response?.data));
  }

  function clearAll() {
    setDepartment("");
    setDescription("");
    setSelectedcategory("");
  }

  function displayalldepartments() {
    axios
      .get("http://localhost:8080/displayalldepartments")
      .then((res) => {
        setDepartmentlist(res.data);
      })
      .catch((err) => toast.error(err.response?.data));
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Form Section */}
      <div className="max-w-xl mx-auto bg-white shadow-lg rounded-2xl p-6 mb-10">

       <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
         Add Department
        </h1>


        <label className="block text-gray-700 font-medium mb-2">
          Select Category
        </label>
        <select
          value={selectedcategory}
          onChange={(e) => setSelectedcategory(e.target.value)}
          className="w-full border border-gray-300 rounded-lg py-2 px-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">--Choose Options--</option>
          {categorylist.map((item) => (
            <option key={item.categoryid} value={item.categoryid}>
              {item.categoryid} - {item.category}
            </option>
          ))}
        </select>

        <label className="block text-gray-700 font-medium mb-2">
          Enter Department
        </label>
        <input
          type="text"
          onChange={(e) => setDepartment(e.target.value)}
          value={department}
          className="w-full border border-gray-300 rounded-lg py-2 px-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <label className="block text-gray-700 font-medium mb-2">
          Enter Description
        </label>
        <textarea
          rows={6}
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          className="w-full border border-gray-300 rounded-lg py-2 px-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 transition-all text-white font-semibold rounded-lg py-2 px-4 shadow-md"
          onClick={adddepartment}
        >
          Add Department +
        </button>
      </div>

      {/* Table Section */}
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-6">
       
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
           List of Departments
        </h1>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Department ID</th>
                <th className="py-3 px-4 text-left">Category</th>
                <th className="py-3 px-4 text-left">Department</th>
                <th className="py-3 px-4 text-left">Description</th>
              </tr>
            </thead>
            <tbody>
              {departmentlist.map((item, index) => (
                <tr
                  key={item.departmentid || index}
                  className="border-b hover:bg-gray-100 transition-all"
                >
                  <td className="py-2 px-4">{item.departmentid}</td>
                  <td className="py-2 px-4">{item.category1?.category}</td>
                  <td className="py-2 px-4">{item.department}</td>
                  <td className="py-2 px-4">{item.description}</td>
                </tr>
              ))}
              {departmentlist.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-4 text-gray-500">
                    No departments found.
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
