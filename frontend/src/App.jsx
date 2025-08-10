// import React Router
import { BrowserRouter, Routes, Route } from "react-router-dom";
//import AuthProvider
import { AuthProvider } from "./context/AuthContext";
import Login from "./auth/Login.jsx";
import Register from "./auth/Register.jsx";
//import SidebarMenu
import SidebarMenu from "./components/SidebarMenu";
//import view admin dashboard
import Dashboard from "./admin/dashboard/index.jsx";
// Import User
import Users from "./admin/users/index.jsx";
import CreateUser from "./admin/users/create.jsx";
import EditUser from "./admin/users/edit.jsx";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter className="container">
        <Routes>
          {/* Route Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Login />} />
          {/* Route Home */}
          <Route path="/home" element={<SidebarMenu />} />
          {/* Route Admin */}
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/users" element={<Users />} />
          <Route path="/admin/users/create" element={<CreateUser />} />
          <Route path="/admin/users/edit/:id" element={<EditUser />} />
          {/* Add other routes as needed */}
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
