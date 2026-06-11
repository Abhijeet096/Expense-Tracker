// import React from 'react'
import {useState} from "react"
const BalanceCard = () => {
     const [balance, setBalance] = useState(0)
  return (
    
   <div className="dashboard">
  <div className="balanceCard">
    <h3>Current Balance</h3>
    <h1>₹{balance}</h1>
  </div>

  <button
    className="addBtn"
    onClick={() => setBalance(balance + 100)}
  >
    + Add
  </button>
</div>
  )
}

export default BalanceCard