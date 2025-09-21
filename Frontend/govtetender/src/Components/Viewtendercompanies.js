import axios from "axios";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";

export default function Viewtendercompanies() 
{
  const [tendercompanylist, setTendercompanylist] = useState([]);

 
  useEffect(() => {
    displayalltenderregcompanies();
  }, []);



function displayalltenderregcompanies()  /* Display All Tender Company List */
{
    axios
      .get("http://localhost:8080/displayalltenderregcompanies")
      .then((res) => {
        setTendercompanylist(res.data);
      })
      .catch((err) => toast.error(err.response?.data));
  };


  return (
    <div className="p-6 bg-gray-100 min-h-[calc(100vh-2rem)]">
     
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-left">
        Tender Company List
        </h1>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tender Company Id
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Company Name
                  </th>
                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Company Emailid
                  </th>
                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Company Address
                  </th>
                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Company Phoneno
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {tendercompanylist.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {item.tendercompanyid}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {item.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {item.emailid}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {item.address}
                    </td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {item.phoneno}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
  );
}
