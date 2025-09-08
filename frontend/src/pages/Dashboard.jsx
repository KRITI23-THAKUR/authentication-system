import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthContext';
import Header from '../components/Header';

const Dashboard = () => {
   
  const {user,logout}=useContext(AuthContext);
  //console.log(user)

  return (

    <div className='bg-neutral-700 min-h-screen'>
      <Header/>
      <div className='text-white text-4xl text-center pt-40'>
      <h1>welcome {user?.fullname}</h1>
      </div>
    </div>
  )
}

export default Dashboard
