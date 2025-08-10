import SidebarMenu from "../../components/SidebarMenu";

//import useState and useEffect
import { useState, useEffect } from 'react';

//import js cookie
import Cookies from 'js-cookie'

export default function Dashboard() {

    //init state user
    const [user, setUser] = useState([]);

    //useEffect
    useEffect(() => {
        // Get user data from cookies
        const userData = Cookies.get('user');
        
        if (userData) {
            //assign user data to state "user"
            setUser(JSON.parse(userData));
        }
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <div className="w-full md:w-1/4">
          <SidebarMenu />
        </div>

        {/* Main Content */}
        <div className="w-full md:w-3/4 bg-white rounded-md shadow-md border border-gray-200">
          <div className="bg-gray-100 px-4 py-2 font-semibold text-gray-700 border-b border-gray-200">
            DASHBOARD
          </div>
          <div className="p-4">
            Selamat Datang, <strong>{user?.name}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
