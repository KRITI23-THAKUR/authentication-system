import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate=useNavigate();
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(JSON.stringify(localStorage.getItem("user")));

  useEffect 

    (() => {
      
      const parsedUser = localStorage.getItem("user");
      setUser(JSON.parse(parsedUser));
      //console.log(JSON.parse(parsedUser));
    },
    []);

    const logout=()=>{
      //console.log(token)
      if(!token || !localStorage.getItem("token")){
        return;
      }
    
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setToken(null);
      setUser(null);
      navigate("/login");
    }
  

  return (
    <AuthContext.Provider value={{ token, setToken, user, setUser ,logout}}>
      {children}
    </AuthContext.Provider>
  );
};
