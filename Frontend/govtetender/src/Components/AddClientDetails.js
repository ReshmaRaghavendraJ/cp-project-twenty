import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

export default function AddClientDetails()
 {
    const[clientname,setClientname]=useState('');
    const[emailid,setEmailid]=useState('');
    const[phoneno,setPhoneno]=useState('');
    const[address,setAddress]=useState('');
    const[dept,setDept]=useState([]);
    const[selecteddept,setSelecteddept]=useState('');

    const bdrid=sessionStorage.getItem('bdrid');

  

    function addclientdetails(e)  /* Bidder Register */
    {
        e.preventDefault();
        const obj={clientname,address,phoneno,dept,emailid};
        axios
         .post(`http://localhost:8080/addclientdetails/${bdrid}`, obj)
              .then((res) => {
                toast.success(res.data);
                clearAll();
              })
              .catch((err) => toast.error(err.response?.data));
    }


    function clearAll()
    {
        setAddress("");
        setClientname("");
        setEmailid("");
        setDept("");
        setPhoneno("");
    }


  return (
    <>
    

    <div class="my-5">

        <div class="container mx-auto max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl shadow-md dark:shadow-white py-4 px-6 sm:px-10 bg-white dark:bg-gray-800 border-emerald-500 rounded-md">
        
            <div class="my-3">

                <h1 class="text-center text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Add Client Details</h1>
                <form action="" method="POST">

        
                    <div class="my-2">
                        <label for="name" class="text-sm sm:text-md font-bold text-gray-700 dark:text-gray-300">Client Name</label>
                        <input type="text" value={clientname} onChange={(e)=>setClientname(e.target.value)} class="block w-full border border-emerald-500 outline-emerald-800 px-2 py-2 text-sm sm:text-md rounded-md my-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                    </div>

         
                    <div class="my-2">
                        <label  class="text-sm sm:text-md font-bold text-gray-700 dark:text-gray-300">Address</label>
                        <input type="text" value={address} onChange={(e)=>setAddress(e.target.value)}  class="block w-full border border-emerald-500 outline-emerald-800 px-2 py-2 text-sm sm:text-md rounded-md my-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                    </div>

                     <div className="my-2">
  <label className="text-sm sm:text-md font-bold text-gray-700 dark:text-gray-300">
    Department
  </label>

  <div className="flex flex-col gap-2 my-2">
    <label className="flex items-center gap-2">
      <input
        type="radio"
        name="department"
        value="Agriculture"
        checked={dept === "Agriculture"}
        onChange={(e) => setDept(e.target.value)}
      />
      Agriculture
    </label>

    <label className="flex items-center gap-2">
      <input
        type="radio"
        name="department"
        value="Construction"
        checked={dept === "Construction"}
        onChange={(e) => setDept(e.target.value)}
      />
      Construction
    </label>

    <label className="flex items-center gap-2">
      <input
        type="radio"
        name="department"
        value="Materials"
        checked={dept === "Materials"}
        onChange={(e) => setDept(e.target.value)}
      />
      Materials
    </label>
  </div>
</div>


              
                   <div class="my-2">
  <label class="text-sm sm:text-md font-bold text-gray-700 dark:text-gray-300">
    Emailid
  </label>
  <input
    type="text"
    value={emailid}
    onChange={(e) => setEmailid(e.target.value)}
    className="block w-full border border-emerald-500 outline-emerald-800 px-2 py-2 
           text-sm sm:text-md rounded-md my-2 bg-white dark:bg-gray-700 
           text-gray-900 dark:text-white"
  />
</div>

    <div class="my-2">
  <label class="text-sm sm:text-md font-bold text-gray-700 dark:text-gray-300">
    Phoneno
  </label>
  <input
    type="text"
    value={phoneno}
    onChange={(e) => setPhoneno(e.target.value)}
    class="block w-full border border-emerald-500 outline-emerald-800 px-2 py-2 
           text-sm sm:text-md rounded-md my-2 bg-white dark:bg-gray-700 
           text-gray-900 dark:text-white"
  />
</div>

     
             
                    <button className="px-4 py-1 bg-emerald-500 rounded-md text-black text-sm sm:text-lg shadow-md" onClick={addclientdetails}>Submit</button>
                </form>
            </div>
        </div>
    </div>
    </>
  )
}
