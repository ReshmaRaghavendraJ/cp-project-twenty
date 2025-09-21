import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewprojects() {
  const [projectlist, setProjectlist] = useState([]);
  const [clientlist, setClientlist] = useState([]);
  const [selectedclient, setSelectedclient] = useState("");
  const bdrid = sessionStorage.getItem("bdrid");

  useEffect(() => {
    getclients();
  }, []);

  function getclients() {
    axios
      .get(`http://localhost:8080/getclients/${bdrid}`)
      .then((res) => {
        setClientlist(res.data);
      })
      .catch((err) => toast.error(err.response?.data || "Error fetching clients"));
  }

  function getclientprojectworks(clientid) {
    axios
      .get(`http://localhost:8080/getclientprojectworks/${clientid}`)
      .then((res) => {
        setProjectlist(res.data);
      })
      .catch((err) => toast.error(err.response?.data || "Error fetching projects"));
  }

  return (
    <div className="p-6 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 min-h-screen">
      {/* Client Selection */}
      <div className="max-w-xl mx-auto bg-white shadow-xl rounded-2xl p-8 mb-10 border border-gray-200">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
          Project List
        </h1>

        <label className="block text-black font-bold mb-2">Select Client</label>
        <select
          value={selectedclient}
          onChange={(e) => {
            const clientid = e.target.value;
            setSelectedclient(clientid);
            if (clientid) {
              getclientprojectworks(clientid);
            } else {
              setProjectlist([]);
            }
          }}
          className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
        >
          <option value="">-- Select Client --</option>
          {clientlist.map((client) => (
            <option key={client.clientid} value={client.clientid}>
              {client.clientname}
            </option>
          ))}
        </select>
      </div>

      {/* Project Cards */}
      <div className="max-w-6xl mx-auto">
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
                className="bg-white shadow-lg rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-all"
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
    </div>
  );
}
