import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

export default function AddClientProjectWork() {
  const [clientlist, setClientlist] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedclient, setSelectedclient] = useState();
  const [projectname, setProjectname] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const bdrid = sessionStorage.getItem("bdrid");

  useEffect(() => {
    getclients();
  }, []);

  function getclients() {
    axios
      .get(`http://localhost:8080/getclients/${bdrid}`)
      .then((res) => setClientlist(res.data))
      .catch((err) => toast.error(err.response?.data || "Error fetching clients"));
  }

  function addclientprojectworks(clientid) {
    const projectData = {
      projectname,
      description,
      status,
    };

    axios
      .post(`http://localhost:8080/addclientprojectworks/${clientid}`, projectData)
      .then((res) => {
        toast.success(res.data);
        // reset form after success
        setProjectname("");
        setDescription("");
        setStatus("");
      })
      .catch((err) => {
        toast.error(err.response?.data || "Something went wrong");
      });
  }

  return (
    <div className="p-6 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 min-h-screen">
      <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
        List of Clients
      </h1>

      {clientlist.length === 0 ? (
        <p className="text-center text-gray-500 italic">No clients found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {clientlist.map((client) => (
            <div
              key={client.clientid}
              className="bg-white shadow-lg rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-all"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                {client.clientname}
              </h2>
              <p className="text-gray-600 mb-1">
                <strong>Department:</strong> {client.department}
              </p>
              <p className="text-gray-600 mb-1">
                <strong>Address:</strong> {client.address}
              </p>
              <p className="text-gray-600 mb-1">
                <strong>Email:</strong> {client.emailid}
              </p>
              <p className="text-gray-600 mb-1">
                <strong>Phone:</strong> {client.phoneno}
              </p>
              <button
                onClick={() => {
                  setShowModal(true);
                  setSelectedclient(client.clientid);
                }}
                className="bg-red-500 hover:bg-red-600 text-white text-sm py-2.5 px-5 mt-4 rounded-xl transition duration-300"
              >
                Add Projects
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[999] grid h-screen w-screen place-items-center bg-black bg-opacity-60 backdrop-blur-sm transition-opacity duration-300">
          <div className="relative m-4 p-4 w-2/5 min-w-[40%] max-w-[40%] rounded-lg bg-white shadow-sm">
            <div className="flex shrink-0 items-center pb-4 text-xl font-medium text-slate-800">
              Add Project Details
            </div>
            <div className="relative border-t border-slate-200 py-4 leading-normal text-slate-600 font-light">
              <label className="block text-black font-bold">Project Name</label>
              <input
                type="text"
                value={projectname}
                onChange={(e) => setProjectname(e.target.value)}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
              />

              <label className="block text-black font-bold mt-3">Description</label>
              <textarea
                rows={6}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
              />

              <label className="block text-black font-bold mt-3">Project Status</label>
              <div className="flex gap-6 mt-2">
                <label className="font-bold text-black">
                  <input
                    type="radio"
                    value="Inprogress"
                    name="status"
                    checked={status === "Inprogress"}
                    onChange={(e) => setStatus(e.target.value)}
                  />{" "}
                  In-Progress
                </label>
                <label className="font-bold text-black">
                  <input
                    type="radio"
                    value="Completed"
                    name="status"
                    checked={status === "Completed"}
                    onChange={(e) => setStatus(e.target.value)}
                  />{" "}
                  Completed
                </label>
                <label className="font-bold text-black">
                  <input
                    type="radio"
                    value="Pending"
                    name="status"
                    checked={status === "Pending"}
                    onChange={(e) => setStatus(e.target.value)}
                  />{" "}
                  Pending
                </label>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center pt-4 justify-end">
              <button
                onClick={() => setShowModal(false)}
                className="rounded-md border border-transparent py-2 px-4 text-center text-sm transition-all text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  addclientprojectworks(selectedclient);
                  setShowModal(false);
                }}
                className="rounded-md bg-green-600 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg ml-2"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
