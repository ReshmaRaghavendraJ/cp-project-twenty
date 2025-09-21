import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Viewstatus()
 {
  const [projectlist, setProjectlist] = useState([]);
  const cltid = sessionStorage.getItem("cltid");

  useEffect(() => {
    getclientprojectworks();
  }, []);

  function getclientprojectworks() {
    // Fetch project list for client
    axios
      .get(`http://localhost:8080/getclientprojectworks/${cltid}`)
      .then((res) => {
        setProjectlist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error fetching projects");
      });
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
        Project Details
      </h1>

      {projectlist.length === 0 ? (
        <p className="text-center text-gray-500 italic">No Project found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectlist.map((item) => (
            <div
              key={item.projectid}
              className="bg-white shadow-lg rounded-2xl p-6 border border-gray-200 hover:shadow-2xl transition-all"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                {item.projectname}
              </h2>
              <p className="text-gray-600 mb-1">
                <strong>Project Id:</strong> {item.projectid}
              </p>
              <p className="text-gray-600 mb-1">
                <strong>Description:</strong> {item.description}
              </p>
              <p className="text-gray-600 mb-1">
                <strong>Status:</strong>{" "}
                <span
                  className={`px-3 py-1 rounded-full text-md font-bold ${
                    item.status === "Completed"
                      ? "bg-green-200 text-green-700"
                      : item.status === "Inprogress"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {item.status}
                </span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
