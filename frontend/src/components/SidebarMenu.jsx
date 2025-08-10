import { Link, useNavigate } from "react-router-dom";

//import hook react
import React, { useContext } from "react";

// import Cookies from js-cookie
import Cookies from "js-cookie";

//import context
import { AuthContext } from "../context/AuthContext";

export default function SidebarMenu() {
  // Menggunakan hook `useNavigate` untuk navigasi
  const navigate = useNavigate();

  //destructure context "setIsAuthenticated"
  const { setIsAuthenticated } = useContext(AuthContext);

  // method to handle logout
  const logout = () => {
    //remove token and user on cookies
    Cookies.remove("token");
    Cookies.remove("user");

    //assign false to state "isAuthenticated"
    setIsAuthenticated(false);

    // redirect to login
    navigate("/login", { replace: true });
  };
  return (
    <div className="bg-white rounded-md shadow-md overflow-hidden border border-gray-200">
      {/* Header */}
      <div className="bg-gray-100 px-4 py-2 font-semibold text-gray-700 border-b border-gray-200">
        MAIN MENU
      </div>

      {/* Menu List */}
      <div className="flex flex-col">
        <Link
          to="/admin/dashboard"
          className="px-4 py-2 text-gray-700 hover:bg-gray-200 transition duration-150"
        >
          Dashboard
        </Link>

        <Link
          to="/admin/users"
          className="px-4 py-2 text-gray-700 hover:bg-gray-200 transition duration-150"
        >
          Users
        </Link>

        <button
          onClick={logout}
          className="px-4 py-2 text-left text-gray-700 hover:bg-red-100 hover:text-red-600 transition duration-150"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
