//import useState dan useEffect
import { useState, useEffect } from "react";

//import SidebarMenu
import SidebarMenu from "../../components/SidebarMenu";

//import useNavigate
import { useNavigate, useParams } from "react-router-dom";

//import js cookie
import Cookies from "js-cookie";

//import api
import api from "../../services/api";

//get token from cookies
const token = Cookies.get("token");

export default function UsersEdit() {
  //useNavigate
  const navigate = useNavigate();

  //destruct ID
  const { id } = useParams();

  //define state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  //state validation
  const [validation, setValidation] = useState([]);

  //method fetchDetailUser
  const fetchDetailUser = async () => {
    //fetch data
    await api.get(`/api/admin/users/${id}`).then((response) => {
      //assign to state
      setName(response.data.data.name);
      setEmail(response.data.data.email);
    });
  };

  //hook useEffect
  useEffect(() => {
    //call method "fetchDetailUser"
    fetchDetailUser();
  }, []);

  //method "updateUser"
  const updateUser = async (e) => {
    e.preventDefault();

    //call api
    api.defaults.headers.common["Authorization"] = token;
    await api
      .put(`/api/admin/users/${id}`, {
        name: name,
        email: email,
        password: password,
      })
      .then(() => {
        //redirect ke halaman users
        navigate("/admin/users");
      })
      .catch((error) => {
        //assign error to state validation
        setValidation(error.response.data);
      });
  };

  return (
    <div className="container mx-auto my-10 px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar */}
        <SidebarMenu />

        {/* Main Content */}
        <div className="md:col-span-3">
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="px-4 py-2 border-b border-gray-200 font-semibold">
              EDIT USER
            </div>
            <div className="p-4">
              {validation.errors && (
                <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-2 rounded mb-4">
                  {validation.errors.map((error, index) => (
                    <p key={index}>
                      {error.path} : {error.msg}
                    </p>
                  ))}
                </div>
              )}

              <form onSubmit={updateUser} className="space-y-4">
                <div>
                  <label className="block mb-1 font-bold">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block mb-1 font-bold">Email address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block mb-1 font-bold">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                >
                  UPDATE
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
