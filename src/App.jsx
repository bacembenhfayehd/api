import React from 'react'
import UserList from './components/UserList'
import { Route, Routes } from 'react-router-dom'
import UserAdress from './components/UserAdress'
import UserNames from './components/UserNames'
import Navbar from './components/Navbar'

function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/usersEmail' element={<UserList/>}/>
        <Route path='/usersNames' element= {<UserNames/>}/>
        <Route path='/usersAddress' element={<UserAdress/>}/>
      </Routes>
      
    </div>
  )
}

export default App