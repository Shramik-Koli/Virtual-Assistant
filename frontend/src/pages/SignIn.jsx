import React,{useState,useContext, use} from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { userDataContext } from '../context/UserProvider'

function SignIn() {
    const navigate = useNavigate ()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const { serverUrl,userData, setUserData } = useContext(userDataContext)
    const [loading, setLoading] =useState(false)

    const handleSignIn = async(e)=>{
        e.preventDefault()
         setError("")
         setLoading(true)
        try{
            let result = await axios.post(`${serverUrl}/api/auth/login`,
                {email,password},
                {withCredentials:true}
            )
            setUserData(result.data)
            setLoading(false)
            navigate("/home")
            
        }catch(error){
            console.log(error.response.data)
            setUserData(null)
            setLoading(false)
            setError(error.response?.data?.message || "Something went wrong")
        }
    }
  return (
    <div className='h-screen w-full flex'>
        <div className='absolute top-6 left-10 text-white text-xl font-bold z-10'>Sharlia</div>

        <div className='hidden md:flex w-1/2 h-full relative'>
            <img src="https://images.rawpixel.com/image_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcm00MDctMTA5Yi1rcnhsdzdraS5qcGc.jpg" alt="bg" className='w-full h-full object-cover'/>
            <div className=' absolute inset-0 bg-black/50 flex items-center justify-center'>
            <h1 className='text-white text-4xl font-bold text-center px-10'>Welcome Back</h1>
            </div>
        </div>

        <div className='w-full md:w-1/2 flex items-center justify-center bg-slate-900'>
            <div className='w-[400px] bg-slate-800 p-8 rounded-2xl shadow-lg'>
                <h2 className='text-2xl font-bold text-white mb-6'>SignIn</h2>
           <form onSubmit={handleSignIn}>
                <input 
                type="email"
                value={email}
                placeholder='Email'
                className='w-full p-3 mb-4 rounded-lg bg-slate-700 text-white outline-none focus:ring-blue-500'
                onChange={(e)=>setEmail(e.target.value)} />
                <input 
                type="password"
                value={password}
                placeholder='Password'
                className='w-full p-3 mb-4 rounded-lg bg-slate-700 text-white outline-none focus:ring-blue-500'
                onChange={(e)=>setPassword(e.target.value)} />
                {error && <p className="text-red-500">*{error}</p>}
                <button type="submit" className='w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg' disabled = {loading}>{loading?"Loading...":"SignIn"}</button>
           </form>
            <p className='text-gray-400 mt-4 text-sm' onClick={()=>navigate('/signup')}>Don't have an account?{" "}
                <span className='text-blue-500 cursor-pointer'>SignUp</span>
            </p>
            </div>

        </div>
    </div>




    
  )
}

export default SignIn