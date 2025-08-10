//import useState dan useEffect
import { useState, useEffect } from "react";

// import sidebar
import SidebarMenu from "../../components/SidebarMenu";

//import Link
import { Link } from "react-router-dom";

//import js cookie
import Cookies from "js-cookie";

//import api
import api from "../../services/api";

const index = () => {
  //ini state "users"
  const [users, setUsers] = useState([]);

  //define method "fetchDataUsers"
  const fetchDataUsers = async () => {
    //get token from cookies inside the function to ensure it's up-to-date
    const token = Cookies.get("token");

    if (token) {
      //set authorization header with token
      api.defaults.headers.common["Authorization"] = token;

      //fetch data from API with Axios
      try {
        const response = await api.get("/api/admin/users");
        //assign response data to state "users"
        setUsers(response.data.data);
      } catch (error) {
        console.error("There was an error fetching the users!", error);
      }
    } else {
      console.error("Token is not available!");
    }
  };

  //run hook useEffect
  useEffect(() => {
    //call method "fetchDataUsers"
    fetchDataUsers();
  }, []);

  //define method "deleteUser"
  const deleteUser = async (id) => {
    //get token from cookies inside the function to ensure it's up-to-date
    const token = Cookies.get("token");

    if (token) {
      //set authorization header with token
      api.defaults.headers.common["Authorization"] = token;

      try {
        //fetch data from API with Axios
        await api.delete(`/api/admin/users/${id}`);

        //call method "fetchDataUsers"
        fetchDataUsers();
      } catch (error) {
        console.error("There was an error deleting the user!", error);
      }
    } else {
      console.error("Token is not available!");
    }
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
            <h2 className="text-lg font-semibold text-gray-700">USERS</h2>
            <Link
              to="/admin/users/create"
              className="mt-2 sm:mt-0 inline-block bg-blue-600 text-white text-sm px-4 py-2 rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-300 transition"
            >
              Create New User
            </Link>
          </div>

          {/* Table */}
          <div className="p-4 overflow-x-auto">
            <table className="min-w-full border border-gray-200 text-sm">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="px-4 py-2 text-left">Full Name</th>
                  <th className="px-4 py-2 text-left">Email Address</th>
                  <th className="px-4 py-2 text-center w-40">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.length > 0 ? (
                  users.map((user, index) => (
                    <tr
                      key={index}
                      className="border-b border-gray-200 hover:bg-gray-50"
                    >
                      <td className="px-4 py-2">{user.name}</td>
                      <td className="px-4 py-2">{user.email}</td>
                      <td className="px-4 py-2 text-center">
                        <Link
                          to={`/admin/users/edit/${user.id}`}
                          className="inline-block bg-blue-500 text-white text-xs px-3 py-1 rounded-md hover:bg-blue-600 transition mr-2"
                        >
                          EDIT
                        </Link>
                        <button
                          onClick={() => {
                            if (
                              window.confirm(
                                `Apakah Anda yakin ingin menghapus data ${user.name}?`
                              )
                            ) {
                              deleteUser(user.id);
                            }
                          }}
                          className="inline-block bg-red-500 text-white text-xs px-3 py-1 rounded-md hover:bg-red-600 transition"
                        >
                          DELETE
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="px-4 py-4 text-center">
                      <div className="bg-red-100 text-red-600 px-4 py-2 rounded-md">
                        Data Belum Tersedia!
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default index;
