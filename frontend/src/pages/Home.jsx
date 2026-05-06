import React, { useContext, useEffect } from 'react'
import { userDataContext } from '../context/UserProvider'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Home() {
  const {userData,serverUrl,setUserData} = useContext(userDataContext)
  const navigate = useNavigate()

  const handleLogOut = async ()=>{
    try{
      const result = await axios.post(`${serverUrl}/api/auth/logout`,{withCredentials:true})
      setUserData(null)
      navigate("/signin")

    }
    catch(error){
      setUserData(null)
      console.log(error)
    }
  }

  useEffect(()=>{
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) {
    console.log("Speech Recognition not supported");
    return;
      }
    const recognition = new SpeechRecognition()
    recognition.continuous=true,
    recognition.lang='en-US'
    recognition.onresult=(e)=>{
      const transcript = e.results[e.results.length-1][0].transcript.trim()
      console.log(transcript)
    }
    recognition.start()
  },[])




  return (
    <div className='w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353] flex justify-center items-center flex-col gap-[20px]'>
       <button className='absolute top-[20px] right-[20px]  bg-green-600 hover:bg-green-700 text-white p-3 rounded-full'
       onClick={handleLogOut}>Logout</button>
       <button className='absolute top-[100px] right-[20px]  px-[20px] py-[10px] bg-green-600 hover:bg-green-700 text-white p-3 rounded-full'
       onClick={()=>navigate("/customize")}>Customize Your Assistant</button>
      <div className='w-[500px] h-[400px] flex justify-center items-center overflow-hidden rounded-[80px] shadow-lg'> 
          <img src={userData?.assistantImage} alt="" className='h-full w-full object-cover'/>
      </div>
      <h1 className='text-white text-[20px] font-semibold'>I'm {userData.name}</h1>
    </div>
  )
}

export default Home