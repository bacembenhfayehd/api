import { createContext, useEffect, useState } from "react";

export const User = createContext();

function UserProvider({ children }) {
     const[users,setUsers] = useState([]);
    
        useEffect(() => {
            fetch('https://jsonplaceholder.typicode.com/users')
            .then(res => res.json())
            .then(data =>setUsers(data) )  // on met les donnée dans le state
    
        },[])
  return <User.Provider value={{users}}>{children}</User.Provider>;
}

export default UserProvider;
