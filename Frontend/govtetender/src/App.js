import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import About from './Components/About';
import Contact from './Components/Contact';
import Home from './Components/Home';
import Register from './Components/Register';
import Login from './Components/Login';
import {ToastContainer} from 'react-toastify';
import Admindashboard from './Components/Admindashboard';
import Addcategory from './Components/Addcategory';
import Adddepartment from './Components/Adddepartment';
import Addstaffs from './Components/Addstaffs';
import Staffsdashboard from './Components/Staffsdashboard';
import Tenderregister from './Components/Tenderregister';
import Viewtendercompanies from './Components/Viewtendercompanies';
import Tenderdashboard from './Components/Tenderdashboard';
import Addtender from './Components/Addtender';
import Approvetenders from './Components/Approvetenders';
import Viewupdates from './Components/Viewupdates';
import Updatepswd from './Components/Updatepswd';
import Updatepassword from './Components/Updatepassword'; 
import Bidderdashboard from './Components/Bidderdashboard';
import AddClientProjectWork from './Components/AddClientProjectWork';
import AddClientDetails from './Components/AddClientDetails';
import Viewprojects from './Components/Viewprojects';
import Applytender from './Components/Applytender';
import Updatepwd from './Components/Updatepwd';
import Viewappliedtender from './Components/Viewappliedtender';
import Clientdashboard from './Components/Clientdashboard';
import Viewstatus from './Components/Viewstatus';
import Postfeedback from './Components/Postfeedback';
import Updatepwd1 from './Components/Updatepwd1';


export default function App() 
{
  return (
    <>
<Router>
  <Routes>
    <Route path="/" element={<Home/>}/>
     <Route path="/About" element={<About/>}/>
      <Route path="/Register" element={<Register/>}/>
       <Route path="/Login" element={<Login/>}/>
        <Route path="/Contact" element={<Contact/>}/>

        <Route path="Admindashboard" element={<Admindashboard/>}>
        <Route path="Addcategory" element={<Addcategory/>}/>
        <Route path="Adddepartment" element={<Adddepartment/>}/>
        <Route path="Addstaffs" element={<Addstaffs/>}/>
        <Route path="Viewtendercompanies" element={<Viewtendercompanies/>}/>
        </Route>


        <Route path="Staffsdashboard" element={<Staffsdashboard/>}>
        <Route path="Tenderregister" element={<Tenderregister/>}/>
        <Route path="Approvetenders" element={<Approvetenders/>}/>
        <Route path="Updatepassword" element={<Updatepassword/>}/>
        </Route>

        <Route path="Tenderdashboard" element={<Tenderdashboard/>}>
        <Route path="Addtender" element={<Addtender/>}/>
        <Route path="Viewupdates" element={<Viewupdates/>}/>
        <Route path="Updatepswd" element={<Updatepswd/>}/>
        </Route>

        <Route path="Bidderdashboard" element={<Bidderdashboard/>}>
        <Route path="AddClientDetails" element={<AddClientDetails/>}/>
        <Route path="AddClientProjectWork" element={<AddClientProjectWork/>}/>
        <Route path="Viewprojects" element={<Viewprojects/>}/>
        <Route path="Applytender" element={<Applytender/>}/>
        <Route path="Viewappliedtender" element={<Viewappliedtender/>}/>
        <Route path="Updatepwd" element={<Updatepwd/>}/>
        </Route>

        <Route path="Clientdashboard" element={<Clientdashboard/>}> 
        <Route path="Viewstatus" element={<Viewstatus/>}/>
        <Route path="Postfeedback" element={<Postfeedback/>}/>
        <Route path="Updatepwd1" element={<Updatepwd1/>}/>
        </Route>
  </Routes>
</Router>
<ToastContainer/>
    </>
  )
}
