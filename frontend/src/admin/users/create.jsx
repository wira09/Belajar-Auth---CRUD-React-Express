//import SidebarMenu
import SidebarMenu from "../../components/SidebarMenu";
// import link
import { Link } from "react-router-dom";
//import useState
import { useState } from "react";
//import useNavigate
import { useNavigate } from "react-router-dom";
// Import Cookies
import Cookies from "js-cookie";
// import api
import api from "../../services/api";
// get token from cookies
const token = Cookies.get("token");

const create = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [validation, setValidation] = useState([]);

  const storeUser = async (e) => {
    e.preventDefault();
    api.defaults.headers.common["Authorization"] = token;
    await api
      .post("/api/admin/users", { name, email, password })
      .then(() => {
        navigate("/admin/users");
      })
      .catch((error) => {
        setValidation(error.response.data);
      });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <div className="w-full md:w-1/4">
          <SidebarMenu />
        </div>

        {/* Main Content */}
        <div className="w-full md:w-3/4 bg-white rounded-md shadow-md border border-gray-200">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-gray-100 px-4 py-3 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-700">Users Create</h2>
            <Link
              to="/admin/users"
              className="mt-2 sm:mt-0 inline-block bg-blue-600 text-white text-sm px-4 py-2 rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-300 transition"
            >
              Back To Users
            </Link>
          </div>

          {/* Content */}
          <div className="p-4">
            {validation.errors && (
              <div className="bg-red-100 text-red-700 px-4 py-2 rounded-md mb-4">
                {validation.errors.map((error, index) => (
                  <p key={index} className="text-sm">
                    {error.path} : {error.msg}
                  </p>
                ))}
              </div>
            )}

            <form onSubmit={storeUser}>
              <div className="mb-3">
                <label className="block mb-1 font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Full Name"
                />
              </div>

              <div className="mb-3">
                <label className="block mb-1 font-medium text-gray-700">
                  Email address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Email Address"
                />
              </div>

              <div className="mb-3">
                <label className="block mb-1 font-medium text-gray-700">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Password"
                />
              </div>

              <button
                type="submit"
                className="bg-blue-600 text-white text-sm px-4 py-2 rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-300 transition"
              >
                SAVE
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default create;
