import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import Header from "../components/Header";

const FORMDATA = {
  fullname: "",
  email: "",
  password: "",
};

const Signup = () => {
  const { token, setToken, user, setUser } = useContext(AuthContext);

  const navigate = useNavigate();
  const [formdata, setFormdata] = useState(FORMDATA);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formdata),
      });

      const data = await response.json();
      //console.log("Response:", data);
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("token", data.token);

      if (!response.ok) {
        setError(data.message || "Something went wrong");
        return;
      }

      setFormdata(FORMDATA);
      navigate("/dashboard");
    } catch (err) {
      setError("Network error, please try again");
    }
  };

  return (
    <>
      <Header />
      <div className="min-h-screen flex flex-col items-center justify-center bg-neutral-900 px-4 text-white">
        <form
          onSubmit={submitHandler}
          className="flex flex-col gap-3 bg-neutral-800 p-12 rounded-lg shadow-md w-[30%] "
        >
          <h1 className="text-xl font-bold mb-4 text-center">SignUp Page</h1>
          <input
            value={formdata.fullname}
            name="fullname"
            type="text"
            placeholder="Enter your fullname"
            onChange={handleChange}
            className=" border-2 rounded-full px-4 py-3 focus:ring-2 focus:outline-hidden focus:ring-blue-500 focus:border-transparent"
            required
          />

          <input
            value={formdata.email}
            name="email"
            type="email"
            placeholder="Enter your email"
            onChange={handleChange}
            className="border-2 rounded-full px-4 py-3 focus:ring-2 focus:outline-hidden focus:ring-blue-500 focus:border-transparent"
            required
          />

          <input
            value={formdata.password}
            name="password"
            type="password"
            placeholder="Enter your password"
            onChange={handleChange}
            className="border-2 rounded-full px-4 py-3 focus:ring-2 focus:outline-hidden focus:ring-blue-500 focus:border-transparent"
            required
          />

          {error && <p className="text-red-500">{error}</p>}

          <button
            type="submit"
            className=" rounded-full px-4 py-3  bg-blue-600"
          >
            Submit
          </button>
        </form>

        <Link to="/login" className="mt-4 text-blue-700 underline">
          Take me to login page
        </Link>
      </div>
    </>
  );
};

export default Signup;
