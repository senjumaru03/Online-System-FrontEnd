import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const SignIn = () => {
  const [form, setForm] = useState({
    email: "",
    password: ""
  })

  const [admin, setAdmin] = useState({
    email: "admin@gm",
    password: "1234"
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if(form.email === admin.email && form.password === admin.password){
      localStorage.setItem("token", "admin-token");
      window.location.href = '/dashboard';
      return;
    }

    try{
      const res = await axios.post('http://localhost:3000/api/login', form);
      localStorage.setItem("token", res.data.token);
      console.log(res);
      return;
    } catch(err){
      console.log(err);
      alert("Login Failed!")
      return;
    } finally {
      window.location.href = '/homepage';
      return;
    }
  };

  return (
    <>
      <div className="flex justify-center items-center w-[full] h-screen bg-blue-950">
        <div className="flex flex-col gap-3 items-center bg-white p-5 shadow-xl rounded-md w-[400px]">
          <div>
            <h1 className="text-2xl font-semibold mb-4">Sign In</h1>
          </div>
          <div className="flex flex-col gap-6 w-full">
            <form
              className="flex flex-col gap-3 w-auto"
              onSubmit={handleSubmit}
            >
              <div className="flex flex-col gap-1 p-2">
                <label className="text-md">Email</label>
                <input
                  type="text"
                  placeholder="Email"
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="p-2 border border-gray-300 rounded"
                  value={form.email}
                />
              </div>

              <div className="flex flex-col gap-1 p-2">
                <label className="text-md">Password</label>
                <input
                  type="password"
                  placeholder="Password"
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="p-2 border border-gray-300 rounded"
                  value={form.password}
                />
              </div>

              <div className="flex ml-[10px] gap-3">
                <label>Don't have an account yet?</label>
                <Link to="/register" className="font-bold text-blue-600">Sign Up</Link>
              </div>

              <div className="flex p-2 justify-center items-center bg-black shadow-xl mt-10 rounded-md">
                <button className="text-white" type="submit">
                  Login
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignIn;
