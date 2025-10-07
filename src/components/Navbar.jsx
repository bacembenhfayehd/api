import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div style={{display:'flex' , gap:'15px'}}>
        <Link to='/usersEmail'>EMAILS</Link>
        <Link to='/usersAddress' >ADDRESSES</Link>
        <Link to='/usersNames'>NAMES</Link>
    </div>
  )
}

export default Navbar