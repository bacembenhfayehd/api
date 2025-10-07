import React, { useContext } from 'react'
import { User } from '../context/UserContext';

function UserNames() {
    const {users} = useContext(User);
  return (
    <div>
        <h2>les noms des users</h2>
         <ul>
            {users.map((user,index) => (
                <li key={index}>{user.name}</li>
            ))}
        </ul>
    </div>
  )
}

export default UserNames