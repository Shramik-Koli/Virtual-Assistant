import React, { use, useContext, useState } from 'react'
import { useNavigate } from "react-router-dom"
import { userDataContext } from '../context/UserProvider'
import axios from "axios"

function SignUp() {
    const navigate = useNavigate ()
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("") 
    const {serverUrl,userData,setUserData} = useContext(userDataContext)
    const [error, setError] = useState("")
    const [loading, setLoading] =useState(false)

    const handleSignUp = async (e)=>{
        e.preventDefault()
        setError("")
        setLoading(true)
        try{

            let result = await axios.post(`${serverUrl}/api/auth/signup`,{
                name, email, password
            },{withCredentials:true})
            setUserData(result.data)
            setLoading(false)
            navigate("/customize")

        }catch(error){
            console.log(error)
            setUserData(null)
            setLoading(false)
            setError(error.response.data.message)
        }
    }

    return (
        <div className='h-screen w-full flex'>
            <div className='absolute top-6 left-10 text-white text-xl font-bold z-10'>Sharlia</div>
            <div className='hidden md:flex w-1/2 h-full relative'>
                <img src="https://images.rawpixel.com/image_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcm00MDctMTA5Yi1rcnhsdzdraS5qcGc.jpg" alt="bg" className='w-full h-full object-cover'/>
                <div className='absolute inset-0 bg-black/50 flex items-center justify-center'>
                    <h1 className='text-white text-4xl font-bold text-center px-10'>Create Your Account</h1>
                </div>
            </div>

            <div className='w-full md:w-1/2 h-full flex items-center justify-center bg-slate-900'>
                <div className='w-[400px] bg-slate-800 p-9 rounded-3xl shadow-lg'>
                    <h2 className='text-2xl font-bold text-white mb-6 text-center'>SignUp</h2>
                    <form onSubmit={handleSignUp}>
                        <input 
                        type="text"
                        placeholder='Full Name'
                        className='w-full p-3 mb-4 rounded-lg bg-slate-700 text-white outline-none focus:ring-2 focus:ring-green-500' 
                        required onChange={(e)=>setName(e.target.value)} value={name}/>
                        <input 
                        type="email"
                        placeholder='Email'
                        className='w-full p-3 mb-4 rounded-lg bg-slate-700 text-white outline-none focus:ring-2 focus:ring-green-500' 
                        required onChange={(e)=>setEmail(e.target.value)} value={email}/>
                        <input 
                        type="password"
                        placeholder='Password'
                        className='w-full p-3 mb-4 rounded-lg bg-slate-700 text-white outline-none focus:ring-2 focus:ring-green-500' 
                        required onChange={(e)=>setPassword(e.target.value)} value={password}/>
                        {error.length > 0 && <p className='text-red-500'>*{error}</p>}
                        <button className='w-full bg-green-600 hover:bg-green-700 text-white p-3 rounded-lg' disabled={loading}>{loading?"Loading...":"Signup"}</button>
                    </form>

                    <p className='text-gray-400 mt-4 text-sm text-center' 
                    onClick={()=>navigate('/signin')}>Already have an account?:{" "}
                        <span className='text-blue-500 cursor-pointer'>SignIn</span>
                    </p> 
                    

                </div>
            </div>
        </div>
    )
    }

export default SignUp