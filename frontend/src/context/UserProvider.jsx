import axios from 'axios'
import React, { createContext, useEffect, useState } from 'react'
export const userDataContext = createContext()
function UserProvider({children}) {
  const serverUrl = "https://virtual-assistant-backend-m4m7.onrender.com"
  const [userData,setUserData] = useState(null)
  const[frontendImage,setFrontendImage] = useState(null)
    const[backendImage,setBackendImage] =useState(null)
    const[selectedImage,setSelectedImage]=useState(null)

  const handleCurrentUser = async ()=>{
    try{
      const result = await axios.get(`${serverUrl}/api/user/current`,{withCredentials:true})
      setUserData(result.data)
      console.log(result.data)
    }
    catch(error){
      console.log(error)
    }
  }

  const getGeminiResponse = async (command)=>{
    try{
      const result = await axios.post(`${serverUrl}/api/user/asktoassistant`,{command},{withCredentials:true})
      return result.data
    }
    catch(error){
      console.log(error)
    }
  }

  useEffect(()=>{
    handleCurrentUser()
  },[])

  const value ={
      serverUrl,userData,setUserData,backendImage,setBackendImage,frontendImage,setFrontendImage,selectedImage,setSelectedImage,getGeminiResponse
  }
  return (
    <div>
      <userDataContext.Provider value ={value}>
          {children}
      </userDataContext.Provider>
    </div>
  )
}

export const saveChat = async (req, res) => {

  try {

    const { chat } = req.body

    const user = await User.findById(req.userId)

    user.history.push(chat)

    await user.save()

    return res.status(200).json({
      message: "Chat saved"
    })

  }

  catch (error) {

    console.log(error)

    return res.status(500).json({
      message: "Save chat error"
    })

  }
}

export default UserProvider
