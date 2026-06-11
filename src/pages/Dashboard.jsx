// import React from 'react'
import Navbar from "../components/Navbar";
import Welcome from "../components/Welcome"
// import { useState } from "react";
import BalanceCard from "../components/BalanceCard";
const Dashboard = () => {

  return (
    
    <div>
    <Navbar/>
    <Welcome/>
    <BalanceCard/>
    </div>
  )
}

export default Dashboard