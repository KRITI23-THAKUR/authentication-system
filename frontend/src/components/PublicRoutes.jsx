import React, { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import {  Outlet, useNavigate } from "react-router-dom";

const PublicRoutes = () => {
    
  const navigate = useNavigate();

  const { token } = useContext(AuthContext);

  useEffect(() => {
    if (token) {
      navigate("/Dashboard");
    }
  }, [token]);
  return !token ? <Outlet /> : <div>Loading</div>;
  _;
};

export default PublicRoutes;
