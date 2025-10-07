import React, { useContext, useEffect, useState } from 'react'
import { User } from '../context/UserContext'

function UserList() {
    const {users} = useContext(User);
   
  return (
    <div>
        <h2>Liste des email des utilisateurs</h2>
        <ul>
            {users.map((user,index) => (
                <li key={index}>{user.email}</li>
            ))}
        </ul>
    </div>
  )
}

export default UserList