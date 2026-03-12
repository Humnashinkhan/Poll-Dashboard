import { Settings, Moon, Bell, Search } from "lucide-react";
import logo from "../../assets/logo.png"
import profile from "../../assets/profile.jpg";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between h-16 px-6 bg-white shadow-lg">
      
      {/* LEFT LOGO */}
      <div className="flex items-center">
        <img
          src={logo}
          alt="eduDIBON"
          className="h-9 object-contain"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-6">

        {/* SEARCH */}
        <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2 w-72 mr-4">
          <Search size={18} className="text-black" />
          <input
            type="text"
            placeholder="Search"
            className="ml-2 w-full bg-transparent outline-none text-sm"
          />
        </div>

        {/* ICONS */}
        <Settings className="w-5 h-5 text-gray-600 cursor-pointer" />
        <Moon className="w-5 h-5 text-gray-600 cursor-pointer" />
        <Bell className="w-5 h-5 text-gray-600 cursor-pointer" />

        {/* PROFILE */}
        <div className="flex items-center gap-2 cursor-pointer ml-2">
          <img
            src={profile}
            alt="profile"
            className="w-9 h-9 rounded-full object-cover"
          />

          <div className="leading-tight">
            <p className="text-sm font-semibold">Naveen</p>
            <p className="text-xs text-gray-500">admin</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Navbar;