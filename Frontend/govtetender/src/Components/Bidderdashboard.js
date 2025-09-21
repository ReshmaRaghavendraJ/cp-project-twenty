import { Outlet, Link } from "react-router-dom";
import { LayoutDashboard, FolderPlus, Building2, Users, LogOut } from "lucide-react"; // icons

export default function Bidderdashboard()
 {
  return (
    <div className="flex">
      {/* Sidebar */}
      <aside className="relative flex flex-col bg-gradient-to-r from-green-300 to-blue-700 rounded-r-2xl text-white h-screen w-72 p-6 shadow-2xl">
        {/* Title */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-wide flex items-center gap-2">
            <LayoutDashboard className="w-6 h-6" /> Bidder Dashboard
          </h2>
        </div>

        {/* Menu */}
        <nav className="flex flex-col gap-2 text-base font-medium">
          <Link
            to="AddClientDetails"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20 transition duration-300 ease-in-out"
          >
            <FolderPlus className="w-5 h-5" />
            Add Client Details
          </Link>

          <Link
            to="AddClientProjectWork"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20 transition duration-300 ease-in-out"
          >
            <Building2 className="w-5 h-5" />
           Add Client Project Works
          </Link>

          <Link
            to="Viewprojects"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20 transition duration-300 ease-in-out"
          >
            <Users className="w-5 h-5" />
            View Projects
          </Link>


          <Link
            to="Applytender"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20 transition duration-300 ease-in-out"
          >
            <Users className="w-5 h-5" />
            Apply Tenders
          </Link>

              <Link
            to="Viewappliedtender"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20 transition duration-300 ease-in-out"
          >
            <Users className="w-5 h-5" />
            View Applied Tenders
          </Link>

            <Link
            to="Updatepwd"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20 transition duration-300 ease-in-out"
          >
            <Users className="w-5 h-5" />
            Update Password
          </Link>



          <Link
            to="/"
            className="flex items-center gap-3 p-3 rounded-lg mt-4 hover:bg-red-200 hover:text-red-900 bg-red-900 transition duration-300 ease-in-out"
          >
            <LogOut className="w-5 h-5" />
            Log Out
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-100 p-6">
        <Outlet />
      </main>
    </div>
  );
}
