import React, { useContext, useState } from 'react'
import { userDataContext } from '../context/UserProvider'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function CustomizeName() {
    const {userData,backendImage,selectedImage,serverUrl,setUserData}= useContext(userDataContext)
    const[name ,setName] = useState(userData?.name || "")

    const navigate = useNavigate()

    const handleUpdateAssitant = async ()=>{
        try{
            let formData = new FormData()
            formData.append("assistantName",name)
            if(backendImage){
                formData.append("assistantImage",backendImage)
            }
            else{
                formData.append("imageUrl",selectedImage)
            }
            const result = await axios.post(`${serverUrl}/api/user/update`,formData,{withCredentials:true})

            console.log(result.data)
            setUserData(result.data)
            navigate("/")
        }
        catch(error){
            console.log(error)
        }
    }
  return (
    <div className='w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353 flex justify-center items-center flex-col p-[20px] '>
       <h1 className='text-white mb-[30px] text-[40px] text-center'>Enter your <span className='text-blue-200'>Assitant Name</span></h1>
       <input 
        type="text"
        placeholder='   eg: Siri'
        className='w-full max-w-[600px] p-3 mb-4 rounded-lg bg-slate-700 text-white outline-none focus:ring-2 focus:ring-green-500' 
        required 
        onChange={(e)=>setName(e.target.value)} value={name}/>
        {name &&  <button className='cursor-pointer w-[200px] bg-green-600 hover:bg-green-700 text-white p-3 rounded-full mt-[30px]' onClick={()=>{
            handleUpdateAssitant(), navigate("/")
        }}>Create Assitant</button>
        }
       
            
    </div>
  )
}

export default CustomizeName