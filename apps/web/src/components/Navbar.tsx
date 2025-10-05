import React from 'react'
import { NavLink } from 'react-router-dom'
function Navbar() {
  return (
    <div className='bg-gray-400 text-gray-900 shadow-sm rounded-xl p-1 m-1'>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/home">Home</NavLink>
      </nav>  
    </div>
  )
}

export default Navbar