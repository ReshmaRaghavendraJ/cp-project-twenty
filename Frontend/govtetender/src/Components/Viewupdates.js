import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewupdates() {
  const [tenderlist, setTenderlist] = useState([]);
  const tndrcmpid = sessionStorage.getItem("tndrcmpid");

  useEffect(() => {
    gettenders();
  }, []);

  function gettenders() {
    axios
      .get(`http://localhost:8080/gettenders/${tndrcmpid}`)
      .then((res) => {
        setTenderlist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error fetching tenders");
      });
  }

  return (
    <div className="max-w-7xl mx-auto mt-10 px-4">
      <h2 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
        View Tender Details
      </h2>

      {tenderlist.length === 0 ? (
        <p className="text-center text-gray-500 italic">
          No Tenders Found for this Company
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tenderlist.map((item) => (
            <div
              key={item.tenderid}
              className="bg-white shadow-lg rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  <span className="text-red-500">{item.tendername}</span>
                </h2>
                <p className="text-gray-600 mb-2 text-justify">
                  <strong>Description:</strong> {item.description}
                </p>
                <p className="text-gray-600 mb-1">
                  <strong>Bid Start Date:</strong> {item.bidstartdate}
                </p>
                <p className="text-gray-600 mb-1">
                  <strong>Bid End Date:</strong> {item.bidenddate}
                </p>
                <p className="text-gray-600 mb-1">
                  <strong>Publish Date:</strong> {item.publishdate}
                </p>
                <p className="text-gray-600 mb-1">
                  <strong>Status:</strong>{" "}
                  <span className="text-green-600 font-semibold">
                    {item.status}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
