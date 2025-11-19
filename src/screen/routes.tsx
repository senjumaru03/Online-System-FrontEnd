import React, { type JSX } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'

import SignIn from './auth/SignIn'
import SignUp from './auth/SignUp'

import Homepage from './after/Homepage'
import AdminPage from './after/AdminPage'

function ProtectedRoute({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/" />;
  }
  return children;
}

const routes = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SignIn />} />
          <Route path="/Register" element={<SignUp/>} />
          <Route path="/dashboard" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} /> 
          <Route path="/homepage" element={<ProtectedRoute><Homepage /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default routes