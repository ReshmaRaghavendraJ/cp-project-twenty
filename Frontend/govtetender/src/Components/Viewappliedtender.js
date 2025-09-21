import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewappliedtender()
 {
  const bdrid=sessionStorage.getItem('bdrid');
  const[appliedtenderlist,setAppliedtenderlist]=useState([]);

  useEffect(()=>{
    getapplytenderdetails();
  },[])

  function getapplytenderdetails()  /* Dispaly Applied Tender Details */
  {
      axios
      .get(`http://localhost:8080/getapplytenderdetails/${bdrid}`)
      .then((res) => {
        setAppliedtenderlist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }


  return (
    <>
        <div className="max-w-6xl mx-auto mt-10">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
            Applied Tender Details
          </h2>

     
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {appliedtenderlist.map((item) => (
                <div
                  key={item.tenderid}
                  className="bg-white shadow-lg rounded-2xl p-4 border border-gray-200 hover:shadow-xl transition-all"
                >
                  <h2 className="text-xl font-bold text-gray-800 mb-2">
                    <strong className="text-red-500">{item.createtender3?.tendername}</strong>
                  </h2>
                  <p className="text-gray-600 mb-1 text-justify">
                    <strong>Description:</strong>{" "}
                      {item.createtender3?.description}
                  </p>
                  <p className="text-gray-600 mb-1">
                    <strong>Apply Date:</strong>{" "}
                      {item.applydate}
                
                  </p>
                  <p className="text-gray-600 mb-1">
                    <strong>Bid Amount:</strong> <span className="font-bold text-red-500">{item.bidamount}</span>
                  </p>
                  <p className="text-gray-600 mb-1">
                    <strong>Status:</strong><span className="text-green-500 font-bold"> {item.status}</span>
                  </p>
                </div>
              ))}
            </div>
        </div>
    </>
  )
}
