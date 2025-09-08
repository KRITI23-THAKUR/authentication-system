import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

const Home = () => {
  return (
    <>
      <Header />

      <div className=" h-screen flex flex-col bg-neutral-900 text-4xl font-bold text-white items-center  ">
        <div className="pt-40 text-neutral-600 text-6xl ">
          Let's Authenticate
        </div>
      </div>
    </>
  );
};

export default Home;
