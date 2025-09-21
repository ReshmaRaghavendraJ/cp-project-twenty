import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewtenders() {
  const [tendercomplist, setTendercomplist] = useState([]);
  const [tenderlist, setTenderlist] = useState([]);
  const [showtenders, setShowtenders] = useState(false);
  const [bidderlist,setBidderlist]=useState([]);
  const [showbidders,setShowbidders]=useState(false);
  const [clientslist,setClientslist]=useState([]);
  const [showclients,setShowclients]=useState(false);
  const [projectlist,setProjectlist]=useState([]);
  const [showprojects,setShowprojects]=useState(false);
  const [feedbacklist,setFeedbacklist]=useState([]);
  const [showfeedback,setShowfeedback]=useState(false);
  const [selectedTenderId, setSelectedTenderId] = useState(null);
  const stafsid = sessionStorage.getItem('stafsid');

  useEffect(() => {
    gettendercompanies();
  }, []);

  function gettendercompanies()  /* Display Tender Company Details */
  {
    debugger
    axios
      .get(`http://localhost:8080/gettendercompanies/${stafsid}`)
      .then((res) => {
        setTendercomplist(res.data);
        setShowtenders(false);
        setShowbidders(false);
        setShowclients(false);
        setShowprojects(false);
        setShowfeedback(false);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function gettenders(tendercompanyid)   /* Display Tenders Details */
  {
    axios
      .get(`http://localhost:8080/gettenders/${tendercompanyid}`)
      .then((res) => {
        setTenderlist(res.data);
        setShowtenders(true);
        setShowbidders(false);
        setShowclients(false);
        setShowprojects(false);
        setShowfeedback(false);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error fetching tenders");
      });
  }


  function displayapplytenderdetails(tenderid)  /* Display Bidders Details */
  {
      setSelectedTenderId(tenderid);
       axios
      .get(`http://localhost:8080/displayapplytenderdetails/${tenderid}`)
      .then((res) => {
        setBidderlist(res.data);
        setShowbidders(true);
        setShowtenders(true);
        setShowclients(false);
        setShowprojects(false);
        setShowfeedback(false);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error fetching tenders");
      });
  }

  function getclients(bidderid)  /* Display Clients Details */
  {
       axios
      .get(`http://localhost:8080/getclients/${bidderid}`)
      .then((res) => {
        setClientslist(res.data);
        setShowbidders(true);
        setShowtenders(true);
        setShowclients(true);
        setShowprojects(false);
        setShowfeedback(false);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function getclientprojectworks(clientid)  /* Display Projects */
  {
      axios
      .get(`http://localhost:8080/getclientprojectworks/${clientid}`)
      .then((res) => {
        setProjectlist(res.data);
        setShowbidders(true);
        setShowtenders(true);
        setShowclients(true);
        setShowprojects(true);
        setShowfeedback(false);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function getfeedback(projectid)   /* Display Feedback List */
  {
       axios
      .get(`http://localhost:8080/getfeedback/${projectid}`)
      .then((res) => {
        setFeedbacklist(res.data);
        setShowbidders(true);
        setShowtenders(true);
        setShowclients(true);
        setShowprojects(true);
        setShowfeedback(true);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function approvebidder(bidderid,tenderid)   /* Approve Bidder */
  {
      axios
      .put(`http://localhost:8080/approvebidder/${bidderid}/${tenderid}`)
      .then((res) => {
        toast.success(res.data);
         displayapplytenderdetails(tenderid); // refresh bidders list
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }


  return (
    <>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
          View Tender Company Details
        </h1>

        {tendercomplist.length === 0 ? (
          <p className="text-center text-gray-500 italic">No Company found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tendercomplist.map((item) => (
              <div
                key={item.tendercompanyid}
                className="bg-white shadow-lg rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-all"
              >
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  <strong className="text-red-500">{item.name}</strong>
                </h2>
                <p className="text-gray-600 mb-1">
                  <strong>Address:</strong>{" "}
                  <span className="text-green-500 font-bold">
                    {item.address}
                  </span>
                </p>
                <p className="text-gray-600 mb-1">
                  <strong>Phoneno:</strong> {item.phoneno}
                </p>
                <p className="text-gray-600 mb-1">
                  <strong>Emailid:</strong> {item.emailid}
                </p>
                <button
                  type="button"
                  className="w-full mt-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all text-white font-semibold rounded-lg py-2 shadow-lg"
                  onClick={() => gettenders(item.tendercompanyid)}
                >
                  View Tenders
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {showtenders && (
        <div className="max-w-6xl mx-auto mt-10">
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
                  className="bg-white shadow-lg rounded-2xl p-4 border border-gray-200 hover:shadow-xl transition-all"
                >
                  <h2 className="text-xl font-bold text-gray-800 mb-2">
                    <strong className="text-red-500">{item.tendername}</strong>
                  </h2>
                  <p className="text-gray-600 mb-1 text-justify">
                    <strong>Description:</strong>{" "}
                      {item.description}
                  </p>
                  <p className="text-gray-600 mb-1">
                    <strong>Bid Start Date:</strong>{" "}
                      {item.bidstartdate}
                
                  </p>
                  <p className="text-gray-600 mb-1">
                    <strong>Bid End Date:</strong> {item.bidenddate}
                  </p>
                  <p className="text-gray-600 mb-1">
                    <strong>Publish Date:</strong> {item.publishdate}
                  </p>
                  <p className="text-gray-600 mb-1">
                    <strong>Status:</strong><span className="text-green-500 font-bold"> {item.status}</span>
                  </p>
                   <button
                  type="button"
                  className="w-full mt-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all text-white font-semibold rounded-lg py-2 shadow-lg"
                  onClick={()=>displayapplytenderdetails(item.tenderid)}
                >
                  View Bidders
                </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}


      {
        showbidders &&(
           <div className="max-w-6xl mx-auto mt-10">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
            View Bidder Details
          </h2>

          {bidderlist.length === 0 ? (
            <p className="text-center text-gray-500 italic">
              No Bidder Found
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {bidderlist.map((item) => (
                <div
                  key={item.bidderregister1?.bidderid}
                  className="bg-white shadow-lg rounded-2xl p-4 border border-gray-200 hover:shadow-xl transition-all"
                >
                  <h2 className="text-xl font-bold text-gray-800 mb-2">
                    <strong className="text-red-500">{item.bidderregister1?.biddername}</strong>
                  </h2>
                  <p className="text-gray-600 mb-1 text-justify">
                    <strong>Address:</strong>{" "}
                      {item.bidderregister1?.address}
                  </p>
                  <p className="text-gray-600 mb-1">
                    <strong>Emailid:</strong>{" "}
                      {item.bidderregister1?.emailid}
                
                  </p>
                  <p className="text-gray-600 mb-1">
                    <strong>Phoneno:</strong> {item.bidderregister1?.phoneno}
                  </p>
                   <button
                  type="button"
                  className="w-full mt-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all text-white font-semibold rounded-lg py-2 shadow-lg"
                onClick={()=>getclients(item.bidderregister1?.bidderid)}
                >
                  View Clients Details
                </button>
                
    <button
      type="button"
      className="w-full mt-3 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 transition-all text-white font-semibold rounded-lg py-2 shadow-lg"
      onClick={()=>approvebidder(item.bidderregister1?.bidderid,selectedTenderId)}
    >
      Approve Bidder
    </button>
                </div>
              ))}
            </div>
          )}
        </div>
        )
      }


      {showclients && (
        <div className="max-w-6xl mx-auto mt-10">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
            View Clients Details
          </h2>

          {clientslist.length === 0 ? (
            <p className="text-center text-gray-500 italic">
              No Clients Found
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {clientslist.map((item) => (
                <div
                  key={item.clientid}
                  className="bg-white shadow-lg rounded-2xl p-4 border border-gray-200 hover:shadow-xl transition-all"
                >
                  <h2 className="text-xl font-bold text-gray-800 mb-2">
                    <strong className="text-red-500">{item.clientname}</strong>
                  </h2>
                  <p className="text-gray-600 mb-1 text-justify">
                    <strong>Address:</strong>{" "}
                      {item.address}
                  </p>
                  <p className="text-gray-600 mb-1">
                    <strong>Department:</strong>{" "}
                      {item.dept}
                
                  </p>
                  <p className="text-gray-600 mb-1">
                    <strong>Emailid:</strong> {item.emailid}
                  </p>
                  <p className="text-gray-600 mb-1">
                    <strong>Phoneno:</strong> {item.phoneno}
                  </p>
                   <button
                  type="button"
                  className="w-full mt-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all text-white font-semibold rounded-lg py-2 shadow-lg"
                onClick={()=>getclientprojectworks(item.clientid)}
                >
                  View clients Projects
                </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}




       {showprojects && (
        <div className="max-w-6xl mx-auto mt-10">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
            View Clients Project Details
          </h2>

          {projectlist.length === 0 ? (
            <p className="text-center text-gray-500 italic">
              No Projects Found
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projectlist.map((item) => (
                <div
                  key={item.projectid}
                  className="bg-white shadow-lg rounded-2xl p-4 border border-gray-200 hover:shadow-xl transition-all"
                >
                  <h2 className="text-xl font-bold text-gray-800 mb-2">
                    <strong className="text-red-500">{item.projectname}</strong>
                  </h2>
                  <p className="text-gray-600 mb-1 text-justify">
                    <strong>Description:</strong>{" "}
                      {item.description}
                  </p>
                  <p className="text-gray-600 mb-1">
                    <strong>Status:</strong>{" "}
                      {item.status}
                      </p>
                   <button
                  type="button"
                  className="w-full mt-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all text-white font-semibold rounded-lg py-2 shadow-lg"
                  onClick={()=>getfeedback(item.projectid)}
               >
                  View Feedback
                </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}



       {
        showfeedback &&(
           <div className="max-w-6xl mx-auto mt-10">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
            View Bidder's Feedback
          </h2>

          {feedbacklist.length === 0 ? (
            <p className="text-center text-gray-500 italic">
              No Feedback Found
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {feedbacklist.map((item) => (
  <div
    key={item.feedbackid}
    className="bg-white shadow-lg rounded-2xl p-4 border border-gray-200 hover:shadow-xl transition-all"
  >
    <h2 className="text-xl font-bold text-gray-800 mb-2">
      <strong className="text-green-500">{item.feedback}</strong>
    </h2>
    <p className="text-gray-600 mb-1 text-justify">
      <strong>Feedbackdate:</strong>
         {item.feedbackdate}
    </p>
    <p className="text-gray-600 mb-1">
      <strong>Ratings:</strong>{" "}
      {[...Array(5)].map((star, index) => (
        <span
          key={index}
          className={
            index < item.ratings
              ? "text-yellow-400 text-xl"
              : "text-gray-300 text-xl"
          }
        >
          ★
        </span>
      ))}
    </p>
  </div>
))}

            </div>
          )}
        </div>
        )
      }

    </>
  );
}
