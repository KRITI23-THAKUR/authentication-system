import React, { useContext } from "react";

import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Header = () => {
  const { token ,user ,logout} = useContext(AuthContext);
  return (
    <header>
      <nav className="flex fixed justify-between bg-neutral-900 text-white w-full h-24 ">
        <div className="flex  flex-col items-start justify-center h-full w-full pl-8 ">
          <h1>LOGO</h1>
        </div>
        <div className="flex flex-row items-center h-full w-full justify-end gap-10 pr-6">
          {token && (
            <>
            <Link className=" text-lg" to="/dashboard">
             Hey {user.fullname} !
            </Link>
            <button onClick={logout}>Logout</button>
            </>
          )}

          {!token && (
            <>
              <Link className=" text-lg" to="/login">
                Login
              </Link>

              <Link className="text-lg " to="/signup">
                Signup
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
