import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Addtender() {
  const [tendername, setTendername] = useState("");
  const [description, setDescription] = useState("");
  const [bidstartdate, setBidstartdate] = useState("");
  const [bidenddate, setBidenddate] = useState("");
  const [publishdate, setPublishdate] = useState("");
  const [tenderslist, setTenderslist] = useState([]);
  const tndrcmpid = sessionStorage.getItem("tndrcmpid");

  useEffect(() => {
    gettenders();
  }, []);

  function addtenders(e) {
    e.preventDefault();
    const obj = {
      tendername,
      description,
      bidstartdate,
      bidenddate,
      publishdate,
    };

    axios
      .post(`http://localhost:8080/addtenders/${tndrcmpid}`, obj)
      .then((res) => {
        toast.success(res.data);
        gettenders();
        clearAll();
      })
      .catch((err) => toast.error(err.response?.data));
  }

  function gettenders() {
    axios
      .get(`http://localhost:8080/gettenders/${tndrcmpid}`)
      .then((res) => {
        setTenderslist(res.data);
      })
      .catch((err) => toast.error(err.response?.data));
  }

  function clearAll() {
    setDescription("");
    setBidstartdate("");
    setBidenddate("");
    setTendername("");
    setPublishdate("");
  }

  return (
    <div className="p-6 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 min-h-screen">
      {/* Form Section */}
      <div className="w-full mx-auto bg-white shadow-xl rounded-2xl p-8 mb-10 border border-gray-200">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
          Add Tenders
        </h1>

        {/* Tenders Inputs */}
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Tender Name
            </label>
            <input
              type="text"
              onChange={(e) => setTendername(e.target.value)}
              value={tendername}
              className="w-full border border-gray-300 rounded-lg py-2 px-3 mb-4 focus:ring-2 focus:ring-purple-400"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Description
            </label>
            <textarea
              rows={5}
              onChange={(e) => setDescription(e.target.value)}
              value={description}
              className="w-full border border-gray-300 rounded-lg py-2 px-3 mb-4 focus:ring-2 focus:ring-purple-400"
            />
          </div>
        </div>

        <label className="block text-gray-700 font-medium mb-2">
          Bid Start Date
        </label>
        <input
          type="datetime-local"
          onChange={(e) => setBidstartdate(e.target.value)}
          value={bidstartdate}
          className="w-full border border-gray-300 rounded-lg py-2 px-3 mb-4 focus:ring-2 focus:ring-purple-400"
        />

        <label className="block text-gray-700 font-medium mb-2">
          Bid End Date
        </label>
        <input
          type="datetime-local"
          onChange={(e) => setBidenddate(e.target.value)}
          value={bidenddate}
          className="w-full border border-gray-300 rounded-lg py-2 px-3 mb-4 focus:ring-2 focus:ring-purple-400"
        />

        <label className="block text-gray-700 font-medium mb-2">
          Publish Date
        </label>
        <input
          type="datetime-local"
          onChange={(e) => setPublishdate(e.target.value)}
          value={publishdate}
          className="w-full border border-gray-300 rounded-lg py-2 px-3 mb-4 focus:ring-2 focus:ring-purple-400"
        />

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all text-white font-semibold rounded-lg py-3 shadow-lg"
          onClick={addtenders}
        >
          Create Tender
        </button>
      </div>

      {/* Cards Section */}
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
          List of Tenders
        </h1>

        {tenderslist.length === 0 ? (
          <p className="text-center text-gray-500 italic">
            No Tenders found.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tenderslist.map((item) => (
              <div
                key={item.tenderid}
                className="bg-white border border-gray-200 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all"
              >
                <h2 className="text-xl font-bold text-red-600 mb-2">
                  {item.tendername}
                </h2>
                <p className="text-gray-600 text-sm mb-3 text-justify">
                  {item.description}
                </p>
                <p className="text-gray-700">
                  <strong>Bid Start:</strong>{" "}
                  {new Date(item.bidstartdate).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
                <p className="text-gray-700">
                  <strong>Bid End:</strong>{" "}
                  {new Date(item.bidenddate).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
                <p className="text-gray-700">
                  <strong>Tender Publish:</strong> {item.publishdate}
                </p>
                <div className="mt-4 flex justify-right">
    <span
      className={`px-4 py-1 text-sm font-medium rounded-full ${
        item.status === "Tender Created" && "bg-green-100 text-green-700"
      }
      `}
    >
      {item.status}
    </span>
  </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
