import React, { useContext } from 'react'
import {Navigate, Route, Routes} from 'react-router-dom'
import SignUp from './pages/SignUp'
import SignIn from './pages/SignIn'
import Customize from './pages/Customize'
import { userDataContext } from './context/UserProvider'
import Home from './pages/Home'
import CustomizeName from './pages/CustomizeName'
function App() {
  const {userData,setUserData} = useContext(userDataContext)
  return (
    <Routes>
      <Route path='/' element={(userData?.assistantImage && userData?.assistantName)?<Home/> : <Navigate to ={"/customize"}/>}></Route>
      <Route path='/signup' element={!userData?<SignUp/>: <Navigate to={"/"}/>}></Route>
      <Route path='/signin' element={!userData?<SignIn/>: <Navigate to={"/"}/>}></Route>
      <Route path='/customize' element={userData?<Customize/>: <Navigate to={"/signin"}/>}></Route>
       <Route path='/customizename' element={userData?<CustomizeName/>: <Navigate to={"/signin"}/>}></Route>
    </Routes>
  )
}

export default App
