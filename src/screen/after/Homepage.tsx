import { useState, useEffect } from "react";
import axios from "axios";

interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
}

const Homepage = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [showLogout, setShowLogout] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          window.location.href = "/";
          return;
        }

        const res = await axios.get("http://localhost:3000/api/userInfo", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(res.data);
      } catch (err) {
        console.error("Error fetching user data:", err);
        localStorage.removeItem("token");
        window.location.href = "/";
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

  const handleLogout = async () => {
    try{
      const token = localStorage.getItem("token");

      await axios.post("http://localhost:3000/api/logout", 
        {}, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    }catch(err){
      console.error("Error during logout:", err);
    }finally{
      localStorage.removeItem("token");
      window.location.href = "/";
    }
  };

  const confirmLogout = () => {
    setShowLogout(true);
  };

  const cancelLogout = () => {
    setShowLogout(false);
  };

  return (
    <>
      <div className="flex justify-center items-center w-[full] h-screen mx-auto p-5 flex-col">
        <h1 className="text-3xl font-bold">
          Hello, {user?.firstName} {user?.lastName}!
        </h1>
        <p className="text-gray-600 mt-2">Welcome to your homepage</p>
        <button
          onClick={confirmLogout}
          className="text-black bg-blue-50 p-3 mt-2 rounded-md shadow-md hover:bg-blue-100 transition-colors cursor-pointer"
        >
          Logout
        </button>
      </div>

      {showLogout && (
        <div className="fixed w-full h-full flex justify-center items-center inset-0 bg-opacity-50 bg-transparent">
          <div className="p-8 shadow-md bg-blue-50 w-[400px]">
            <h1 className="mb-3 font-bold text-2xl">Logout</h1>
            <div className="border-2 border-black mb-4"></div>
            <p>Are you sure you want to logout?</p>
            <div className="flex gap-5 mt-10">
              <button onClick={handleLogout} className="p-2 shadow-md w-20 bg-green-300 rounded-sm">Yes</button>
              <button onClick={cancelLogout} className="p-2 shadow-md w-20 bg-red-300 rounded-sm">No</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Homepage;
