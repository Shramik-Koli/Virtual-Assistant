import React, { useContext, useState } from 'react'
import Card from '../components/Card'
import Assistant1 from "../assets/Assistant1.png"
import Assistant2 from "../assets/Assistant2.png"
import Assistant3 from "../assets/Assistant3.png"
import Assistant4 from "../assets/Assistant4.png"
import { BiSolidImageAdd } from "react-icons/bi";
import { useRef } from 'react'
import { userDataContext } from '../context/UserProvider'
import { useNavigate } from 'react-router-dom'



function Customize() {
  const {serverUrl,userData,setUserData,backendImage,setBackendImage,frontendImage,setFrontendImage,selectedImage,setSelectedImage} = useContext(userDataContext)
  
  const inputImage = useRef()
  const handleImage=(e)=>{
    const file = e.target.files[0]
    setBackendImage(file)
    setFrontendImage(URL.createObjectURL(file))
  }
  const navigate = useNavigate()
  return (
    <div className='w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353 flex justify-center items-center flex-col p-[20px] ' >
        <h1 className='text-white mb-[30px] text-[40px] text-center'>Select your <span className='text-blue-200'>Assistant Image</span></h1>
        <div className='w-full max-w-[900px] flex justify-center items-center flex-wrap gap-[20px]'>
            <Card image={Assistant1}></Card>
            <Card image={Assistant2}></Card>
            <Card image={Assistant3}></Card>
            <Card image={Assistant4}></Card>

            <div className={`w-[80px] h-[160px] lg:w-[150px] lg:h-[250px] bg-[#030326] border-2 border-blue-500 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-950 cursor-pointer hover:border-4 hover:border-white
            flex items-center justify-center ${selectedImage === "input"? "border-4 border-white shadow-2xl shadow-blue-950" : null}`} onClick={()=>{
              inputImage.current.click()
              setSelectedImage("input") 
            }}>
              {!frontendImage && <BiSolidImageAdd className='text-white w-[25px] h-[25px] ' />}
              {frontendImage && <img src={frontendImage} className='h-full object-cover'></img>}
            </div>

            <input type="file" accept='image/*' ref={inputImage} hidden onChange={handleImage}/>
        </div>
        {selectedImage && <button className='cursor-pointer w-[100px] bg-green-600 hover:bg-green-700 text-white p-3 rounded-full mt-[30px]'
        onClick={()=>navigate("/customizename")}>Next</button>}
        
        
    </div>
  )
}

export default Customize