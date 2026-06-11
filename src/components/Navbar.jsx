// import React from 'react'

const Navbar = () => {
  return (
    <div>
        <nav>
        <li>
            <ul><a href="dashboard">Dashboard</a></ul>
            <ul><a href="expenses">Add Expense</a></ul>
            <ul><a href="transactions">Transactions</a></ul>
            <ul><a href="analytics">Analytics</a></ul>
        </li>
        </nav>
    </div>
  )
}

export default Navbar