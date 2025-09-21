import { useState } from "react";
import Navbarss from "./Navbarss";
import {toast} from 'react-toastify';
import { useNavigate } from "react-router-dom";
import axios from 'axios';


export default function Login() 
{
  const users=["Admin","Staffs","Tenders","Bidders","Clients"];
  const[selectedusers,setSelectedusers]=useState('');
  const navigate=useNavigate();
  const[password,setPassword]=useState('');
  const[emailid,setEmailid]=useState('');


  function handlelogincheck(e)
  {
    e.preventDefault();
      if(selectedusers==="Admin" || selectedusers==="admin")
      {
          axios
            .get(`http://localhost:8080/adminlogincheck/${emailid}/${password}`)
            .then((res)=>{
              sessionStorage.setItem('admid',res.data.adminid);
              navigate('/Admindashboard');
            })
            .catch((err)=>{
              toast.error(err.response.data);
            })
      }
      if(selectedusers==="Staffs" || selectedusers==="staffs")
      {
          axios
            .get(`http://localhost:8080/staffslogincheck/${emailid}/${password}`)
            .then((res)=>{
              sessionStorage.setItem('stafsid',res.data.staffsid);
              navigate('/Staffsdashboard');
            })
            .catch((err)=>{
              toast.error(err.response.data);
            })
      }
      if(selectedusers==="Tenders" || selectedusers==="tenders")
      {
          axios
            .get(`http://localhost:8080/tenderregistercompanylogincheck/${emailid}/${password}`)
            .then((res)=>{
              sessionStorage.setItem('tndrcmpid',res.data.tendercompanyid);
              navigate('/Tenderdashboard');
            })
            .catch((err)=>{
              toast.error(err.response.data);
            })
      }
      if(selectedusers==="Bidders" || selectedusers==="bidders")
      {
          axios
            .get(`http://localhost:8080/bidderlogincheck/${emailid}/${password}`)
            .then((res)=>{
              sessionStorage.setItem('bdrid',res.data.bidderid);
              navigate('/Bidderdashboard');
            })
            .catch((err)=>{
              toast.error(err.response.data);
            })
      }
      if(selectedusers==="Clients" || selectedusers==="clients")
      {
          axios
            .get(`http://localhost:8080/clientlogincheck/${emailid}/${password}`)
            .then((res)=>{
              sessionStorage.setItem('cltid',res.data.clientid);
              navigate('/Clientdashboard');
            })
            .catch((err)=>{
              toast.error(err.response.data);
            })
      }
  }

  return (
    <>
      <Navbarss />

      <div className="bg-violet-100 flex justify-center items-center h-screen">
        {/* Left side image */}
        <div className="w-1/2 h-screen hidden lg:block">
          <img
            src="https://newprojectinformation.com/wp-content/uploads/2023/06/Highway.jpg"
            alt="Placeholder"
            className="object-cover w-full h-full"
          />
        </div>

        {/* Right side login form */}
        <div className="lg:p-36 md:p-52 sm:p-20 p-8 w-full lg:w-1/2">
          <h1 className="text-2xl font-semibold mb-4">Login</h1>
          <form>
            {/* Username */}
            <div className="mb-4 bg-violet-100">
               <label htmlFor="username" className="block text-gray-600">
                Select Usertypes
              </label>
              <select value={selectedusers} onChange={(e)=>setSelectedusers(e.target.value)}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
                >
                <option key={0}>--Choose Options--</option>
                {
                    users.map((item)=>(
                      <option value={item}>{item}</option>
                    ))
                }
              </select><br></br><br></br>


              <label htmlFor="username" className="block text-gray-600">
                Emailid
              </label>
              <input
                type="text"
                name="emailid"
                onChange={(e)=>setEmailid(e.target.value)}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
                autoComplete="off"
              />
            </div>

            {/* Password */}
            <div className="mb-4">
              <label htmlFor="password" className="block text-gray-800">
                Password
              </label>
              <input
                type="password"
                id="password"
                onChange={(e)=>setPassword(e.target.value)}
                name="password"
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
                autoComplete="off"
              />
            </div>


            {/* Login Button */}
            <button
              type="submit"
              className="bg-red-500 hover:bg-blue-600 text-white font-semibold rounded-md py-2 px-4 w-full"
              onClick={handlelogincheck}
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
