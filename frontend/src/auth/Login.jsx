import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";

//import services api
import api from "../services/api";

//import js-cookie
import Cookies from "js-cookie";

//import context
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  //navigate
  const navigate = useNavigate();

  //destructure context "setIsAuthenticated"
  const { setIsAuthenticated } = useContext(AuthContext);

  //define state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  //define state validation
  const [validation, setValidation] = useState([]);
  const [loginFailed, setLoginFailed] = useState([]);

  //function "login"
  const login = async (e) => {
    e.preventDefault();

    //call api login
    await api
      .post("/api/login", {
        email: email,
        password: password,
      })
      .then((response) => {
        //set token and user to cookie
        Cookies.set("token", response.data.data.token);
        Cookies.set("user", JSON.stringify(response.data.data.user));

        //assign true to state "isAuthenticated"
        setIsAuthenticated(true);

        //redirect ke halaman dashboard
        navigate("/admin/dashboard", { replace: true });
      })
      .catch((error) => {
        //assign error to state "validation"
        setValidation(error.response.data);

        //assign error to state "loginFailed"
        setLoginFailed(error.response.data);
      });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white border border-gray-300 rounded-md shadow-md p-6">
        <h1 className="text-3xl font-bold text-center mb-6">Login</h1>

        {validation.message && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {validation.message}
          </div>
        )}

        <form onSubmit={login}>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="mb-6">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition duration-200"
          >
            Login
          </button>
          <p className="mt-4 text-sm text-center text-gray-600">
            Don't have an account?{" "}
            <Link to={`/register`} className="text-blue-500 hover:underline">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
