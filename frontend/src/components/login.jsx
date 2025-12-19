import React from 'react'
import api from '../services/api'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
const [email,setEmail]=useState("")
const [password,setPassword]=useState("")
const navigate=useNavigate()


    const handleLogin= async () => {
        const res = await api.post("/login",{email,password})
        localStorage.setItem("token",res.data.token)
        navigate("/students")
    }

  return (
    <>
      <div>
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input
          type="password"
          placeholder="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleLogin}>Login</button>
      </div>
    </>
  );
}

export default Login
