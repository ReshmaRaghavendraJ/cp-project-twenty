import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Applytender() {
  const [tenderslist, setTenderslist] = useState([]);
  const[bidamount,setBidamount]=useState('');
  const[doc,setDoc]=useState('');
  const bdrid=sessionStorage.getItem('bdrid');

  useEffect(() => {
    displayTenders();
  }, []);

  const displayTenders = () => {
    const now = new Date();
    // Format yyyy-MM-ddTHH:mm
    const pad = (n) => (n < 10 ? "0" + n : n);
    const currentDateTime = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
      now.getDate()
    )}T${pad(now.getHours())}:${pad(now.getMinutes())}`;

    axios
      .get(`http://localhost:8080/displaytenders/${currentDateTime}`)
      .then((res) => setTenderslist(Array.isArray(res.data) ? res.data : []))
      .catch((err) => toast.error(err.response?.data || "Error fetching tenders"));
  };

  const getTimeRemaining = (endDate) => {
    const now = new Date();
    const end = new Date(endDate);
    const diff = end - now;

    if (diff <= 0) return "Ended";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    return `${days}d ${hours}h ${minutes}m left`;
  };

  const Image=(e)=>{
    const file=e.target.files[0];
    setDoc(file);
    const reader=new FileReader();
    reader.readAsDataURL(file);
    reader.onload=()=>{
      setDoc(reader.result);
    };
  };

  function applytender(tenderid)  /* Apply Tender */
  {
    const obj={doc,bidamount};
      axios
      .post(`http://localhost:8080/applytender/${bdrid}/${tenderid}`,obj)
      .then((res)=>{
        toast.success(res.data);
      })
      .catch((err)=>{
        toast.error(err.response.data);
      });
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
        Active Tenders List
      </h1>

      {tenderslist.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {tenderslist.map((tender) => (
            <div
              key={tender.tenderid}
              className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-2xl transition"
            >
              <h2 className="text-xl text-red-500 font-bold mb-2">{tender.tendername}</h2>
              <p className="text-gray-600 mb-1">
                <strong>Bid Start:</strong>{" "}
                {new Date(tender.bidstartdate).toLocaleString()}
              </p>
              <p className="text-gray-600 mb-1">
                <strong>Bid End:</strong>{" "}
                {new Date(tender.bidenddate).toLocaleString()}
              </p>
              <p className="text-gray-700 mb-2"><strong>Description:</strong>{tender.description}</p>
              <p className="text-gray-700 font-semibold"><strong>Publishdate:</strong> <span className="text-green-600 font-bold">{tender.publishdate}</span></p>
              <p className="text-sm text-blue-600 mt-2"><strong>Remaining Time to Bid:</strong>
               <span className="text-red-400 font-bold"> {getTimeRemaining(tender.bidenddate)}</span> 
              </p><br></br>

               <label htmlFor="username" className="block text-gray-600">
                Bid Amount
              </label>
              <input
                type="text"
                onChange={(e)=>setBidamount(e.target.value)}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
                value={bidamount}
                placeholder="Enter Bid Amount"
              />

              <label htmlFor="username" className="block text-gray-600">
                Upload Documents
              </label>
              <input
                type="file"
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
                accept="image/*"
                onChange={Image}
                placeholder="Enter Bid Amount"
              />

            <br></br> <br></br>

             <button className="bg-red-600 hover:bg-red-700 text-white text-sm py-2.5 px-5 mb-2 rounded-xl transition duration-300"
             onClick={()=>applytender(tender.tenderid)}
             >
            Apply Tender
            </button>

            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No active tenders found.</p>
      )}
    </div>
  );
}
