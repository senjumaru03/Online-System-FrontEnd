import {useEffect, useState} from 'react';
import axios from 'axios';

const AdminPage = () => {

  const [ users, setUsers] = useState<number | null>(null);
  const [ loading, setLoading] = useState(true);
  const [ showLogout, setShowLogout] = useState(false);
  const [ error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOnlineUsers = async () => {
      try{
        const token = localStorage.getItem("token");

        if(!token){
          window.location.href = "/";
          return;
        }

        const res = await axios.get("http://localhost:3000/api/onlineUsers", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        
        // console.log("Full response:", res.data);
        // console.log("Count value:", res.data.onlineCount);
        // console.log("Count type:", typeof res.data.onlineCount);
        
        setUsers(res.data.onlineCount);
        setError(null);
      } catch (err){
        // console.error("Error fetching online users:", err);
        setUsers(0);
        setError(null);
      } finally {
        setLoading(false);
      }
    };

    fetchOnlineUsers();

    const interval = setInterval(fetchOnlineUsers, 10000);

    return () => clearInterval(interval);
  }, [])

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

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <>
      <div className="flex justify-center items-center w-full h-screen flex-col bg-gray-100">
        <div className="bg-white p-10 rounded-lg shadow-xl">
          <h1 className="text-3xl font-bold mb-6 text-center">Welcome Admin</h1>
          
          {error ? (
            <p className="text-red-500 text-center">{error}</p>
          ) : (
            <div className="text-center mb-6">
              <h2 className="text-lg text-gray-600 mb-2">Online Users:</h2>
              <span className="text-5xl font-bold text-green-600">
                {users !== null ? users : 'N/A'}
              </span>
            </div>
          )}
          
          <button 
            className="w-full p-3 shadow-md mt-5 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors" 
            onClick={confirmLogout}
          >
            Logout
          </button>
        </div>
      </div>

      {showLogout && (
        <div className="fixed w-full h-full flex justify-center items-center inset-0 bg-black bg-opacity-50">
          <div className="p-8 shadow-xl bg-white w-[400px] rounded-lg">
            <h1 className="mb-3 font-bold text-2xl">Logout</h1>
            <div className="border-2 border-gray-300 mb-4"></div>
            <p className="text-gray-700">Are you sure you want to logout?</p>
            <div className="flex gap-5 mt-10">
              <button 
                onClick={handleLogout} 
                className="p-2 shadow-md w-20 bg-green-400 hover:bg-green-500 rounded-sm transition-colors"
              >
                Yes
              </button>
              <button 
                onClick={cancelLogout} 
                className="p-2 shadow-md w-20 bg-red-400 hover:bg-red-500 rounded-sm transition-colors"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default AdminPage