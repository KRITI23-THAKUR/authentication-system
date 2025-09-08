import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const FORMDATA = {
  fullname: "",
  email: "",
  password: "",
};

const Signup = () => {
  const navigate = useNavigate();
  const [formdata, setFormdata] = useState(FORMDATA);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setError(""); // clear old errors

    try {
      const response = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formdata),
      });

      const data = await response.json();
      console.log("Response:", data);

      if (!response.ok) {
        setError(data.message || "Something went wrong");
        return;
      }

      // ✅ Success → clear form & navigate
      setFormdata(FORMDATA);
      navigate("/login");
    } catch (err) {
      setError("Network error, please try again");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-400 px-4">
      <h1 className="text-xl font-bold mb-4">SignUp Page</h1>

      <form
        onSubmit={submitHandler}
        className="flex flex-col gap-3 bg-white p-6 rounded-lg shadow-md"
      >
        <input
          value={formdata.fullname}
          name="fullname"
          type="text"
          placeholder="Enter your fullname"
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          value={formdata.email}
          name="email"
          type="email"
          placeholder="Enter your email"
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          value={formdata.password}
          name="password"
          type="password"
          placeholder="Enter your password"
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        {error && <p className="text-red-500">{error}</p>}

        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Submit
        </button>
      </form>

      <Link to="/login" className="mt-4 text-blue-700 underline">
        Take me to login page
      </Link>
    </div>
  );
};

export default Signup;
