import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router";

const SignUp = () => {
  
  const [ form, setForm ] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if(form.password !== form.confirmPassword){
      alert("Passwords do not match");
      return;
    }

    try{
      const res = await axios.post('http://localhost:3000/api/addUser', form);
      console.log(res.data);
    }catch(err){
      console.log(err);
    }finally{
      window.location.href = '/';
      alert("Registration Successful!");
    }
  }


  
  return (
    <>
      <div className="flex justify-center items-center w-[full] h-screen bg-green-950">
        <div className="flex flex-col gap-3 items-center bg-white p-5 shadow-xl rounded-md w-auto">
          <div>
            <h1 className="text-2xl font-semibold mb-4">Sign In</h1>
          </div>
          <div className="flex flex-col gap-6 w-full">
            <form className="flex flex-col gap-2 w-auto" onSubmit={handleSubmit}>
              
              <div className="flex flex-row">
                <div className="flex flex-col gap-1 p-2">
                  <label className="text-md">First Name</label>
                  <input
                    type="text"
                    placeholder="First Name"
                    className="p-2 border border-gray-300 rounded"
                    onChange={e => setForm({ ...form, firstName: e.target.value})}
                  />
                </div>

                <div className="flex flex-col gap-1 p-2">
                  <label className="text-md">Last Name</label>
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="p-2 border border-gray-300 rounded"
                    onChange={e => setForm({ ...form, lastName: e.target.value})}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1 p-2">
                <label className="text-md">Email</label>
                <input
                  type="email"
                  placeholder="Email"
                  className="p-2 border border-gray-300 rounded"
                  onChange={e => setForm({ ...form, email: e.target.value})}
                />
              </div>

              <div className="flex flex-col gap-1 p-2">
                <label className="text-md">Password</label>
                <input
                  type="password"
                  placeholder="Password"
                  className="p-2 border border-gray-300 rounded"
                  onChange={e => setForm({ ...form, password: e.target.value})}
                />
              </div>

              <div className="flex flex-col gap-1 p-2">
                <label className="text-md">Confirm Password</label>
                <input
                  type="password"
                  placeholder="Confirm Password"
                  className="p-2 border border-gray-300 rounded"
                  onChange={e => setForm({ ...form, confirmPassword: e.target.value})}
                />
              </div>

              <div className="flex ml-[10px] gap-3">
                <label>Already have an account?</label>
                <Link to="/" className="font-bold text-blue-600">Sign In</Link>
              </div>

              <div className="flex p-2 justify-center items-center bg-black shadow-xl mt-10 rounded-md">
                <button className="text-white">Register</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
