import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import Header from "../components/Header";

const FORMDATA = {
  email: "",
  password: "",
};

const Login = () => {
  const{token,setToken,user,setUser}=useContext(AuthContext);

  
 
  const navigate = useNavigate();
  const [formdata, setFormdata] = useState(FORMDATA);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    //console.log(formdata);
    setFormdata(FORMDATA);

    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "content-Type": "application/json", 
        },
        body: JSON.stringify(formdata),
      });
      
      if (response?.ok) {
        const data = await response.json();

        //console.log(data);
        setToken(data.token);

        setUser(data.user);
        
        localStorage.setItem("user",JSON.stringify(data.user))
        localStorage.setItem("token",data.token)
      
        
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <>
      <Header/>
    <div className="min-h-screen flex items-center justify-center bg-neutral-900 px-4">
    
      <div className="bg-neutral-800 text-white shadow-lg rounded-lg p-10 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6">
          Login
        </h1>
        <form onSubmit={submitHandler} className="flex flex-col space-y-4">
          <input
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={formdata.email}
            name="email"
            type="email"
            placeholder="Enter your email"
            onChange={handleChange}
            required
          />
          <input
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={formdata.password}
            name="password"
            type="password"
            placeholder="Enter your password"
            onChange={handleChange}
            required
          />
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-md transition-colors duration-200"
          >
            Submit
          </button>
        </form>
        <p className="text-center text-gray-600 mt-4">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-500 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
    </>
  );
};

export default Login;
