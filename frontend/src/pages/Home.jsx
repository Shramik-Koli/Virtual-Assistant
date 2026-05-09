import React, { useContext, useEffect, useState, useRef } from 'react'
import { userDataContext } from '../context/UserProvider'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import ai from '../assets/ai.gif'
import user from '../assets/user.gif'
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";

function Home() {
  const { userData, serverUrl, setUserData, getGeminiResponse } = useContext(userDataContext)
  const navigate = useNavigate()
  const [listening, setListening] = useState(false)
  const [userText,setUserText]=useState("")
  const [aiText,setAiText]=useState("")
  const [messages, setMessages] = useState([])
  const recognitionRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const isProcessing = useRef(false)
  const activeConversation = useRef(false)
  const chatEndRef = useRef(null)
  const listeningRef = useRef(false)
  const startSound = new Audio("/start.mp3")
  const [currentChat, setCurrentChat] = useState([])
  const stopSound = new Audio("/stop.mp3")
  const handleLogOut = async () => {
    try {
      await axios.post(`${serverUrl}/api/auth/logout`, {}, { withCredentials: true })
      setUserData(null)
      navigate("/signin")
    } catch (error) {
      setUserData(null)
      console.log(error)
    }
  }

  const toggleListening = async() => {
    if (!recognitionRef.current) return

    if (listeningRef.current) {
      if (currentChat.length > 0) {

  setCurrentChat([])
}
      recognitionRef.current.stop()

      listeningRef.current = false
      setListening(false)
      stopSound.play()

    } else {
      recognitionRef.current.start()

      listeningRef.current = true
      setListening(true)
      startSound.play()
    }
  }

  const speak = (text) => {
    recognitionRef.current?.stop()
    // setListening(false)

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)

    const voices = window.speechSynthesis.getVoices()
    const preferred = voices.find(v => v.name.includes('Google US English'))
      || voices.find(v => v.name.includes('Samantha'))
      || voices.find(v => v.name.includes('Google UK English Female'))
      || voices.find(v => v.lang === 'en-US' && v.localService === false)
      || voices[0]

    utterance.voice = preferred
    utterance.rate = 1
    utterance.pitch = 1
    utterance.volume = 1
    
    window.speechSynthesis.speak(utterance)
  }

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth"
    })
  }, [messages])

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) return

    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.lang = 'en-US'
    recognition.interimResults = false
    recognition.onerror = (e) => {
        console.log("Speech recognition error:", e)
      }

      recognition.onend = () => {

  console.log("Recognition ended")

        if (listeningRef.current) {
          try {
            recognition.start()
          } catch (err) {
            console.log(err)
          }
        }
      }

    recognition.onresult = async (e) => {
  const transcript = e.results[e.results.length - 1][0].transcript.trim()
  console.log(transcript)

  setUserText(transcript)
  const userMsg = {
  sender: "user",
  text: transcript
}

setMessages(prev => [...prev, userMsg])

setCurrentChat(prev => [...prev, userMsg])
  setAiText("")

  const wakeWord = userData.assistantName.toLowerCase()

  if (
    transcript.toLowerCase().includes(wakeWord) ||
    activeConversation.current
  ) {
    if (isProcessing.current) return

    isProcessing.current = true
    activeConversation.current = true

    if (window.conversationTimer) clearTimeout(window.conversationTimer)

    window.conversationTimer = setTimeout(() => {
      activeConversation.current = false
    }, 30000)

    setAiText("Typing...")
    const data = await getGeminiResponse(transcript)
    console.log(data)

    if (data && data.response) {
      setUserText("")
      setAiText(data.response)
      const aiMsg = {
        sender: "ai",
        text: data.response
      }

      setMessages(prev => [...prev, aiMsg])

      setCurrentChat(prev => [...prev, aiMsg])
      speak(data.response)

      if (data.type === "google_search") {
        const query = encodeURIComponent(data.userInput)
        window.open(`https://www.google.com/search?q=${query}`, "_blank")
      }

      if (
        data.type === "youtube_search" ||
        data.type === "youtube_play"
      ) {
        const query = encodeURIComponent(data.userInput)
        window.location.href =
          `https://www.youtube.com/results?search_query=${query}`
      }
    }

    isProcessing.current = false
  }
}

    recognitionRef.current = recognition
    
  }, [userData])

  useEffect(() => {
  if (userData?.name && userData?.assistantName) {

    const greeting = `Hello ${userData.name}, I am ${userData.assistantName}. How can I help you today?`

    setAiText(greeting)

  }
  }, [])

  
return (
  <div className="w-full min-h-screen bg-gradient-to-t from-black to-[#030353] flex flex-col items-center gap-5 px-4 py-6 relative">

  
    <div className="absolute hidden lg:flex top-4 right-4 flex flex-col gap-2 items-end">
      
      <button
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full"
        onClick={handleLogOut}
      >
        Logout
      </button>

      
    </div>


    <div className="absolute top-4 left-4 z-40">
      <GiHamburgerMenu
        className="w-7 h-7 text-white cursor-pointer hover:scale-110 transition"
        onClick={() => setMenuOpen(true)}
      />
    </div>

     <div className="absolute top-4 right-4 z-40">
            <button
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full"
              onClick={handleLogOut}
            >
              Logout
            </button>
          </div>

    {menuOpen && (
      <div className="fixed inset-0 z-50 flex">

        
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />

        
        <div className="relative w-[65%] sm:w-[45%] md:w-[35%] h-full bg-[#0f172a] p-6 flex flex-col gap-5 shadow-2xl">

          <h1 className="text-white text-xl font-semibold">
            Menu
          </h1>

          <div className="absolute top-4 right-4 text-white w-7 h-7 cursor-pointer">
            <IoMdClose
              className="text-white w-7 h-7 cursor-pointer"
              onClick={() => setMenuOpen(false)}
            />
          </div>

          <button
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-full"
            onClick={() => {
              navigate("/customize")
              setMenuOpen(false)
            }}
          >
            Customize Assistant
          </button>

          <div className='w-full h-[2px] bg-gray-400'></div>
          <h1 className='text-white text-xl font-semibold'>History</h1>
          <div className='hide-scrollbar w-full gap-[14px] overflow-y-auto flex flex-col flex-1 max-h-[calc(100vh-280px)] pr-1'>

  {userData?.history?.map((his, index) => (

    <div
      key={index}
      className="bg-white/5 rounded-xl p-3 border border-gray-700"
    >

      <p className="text-green-400 text-[14px] font-semibold">
        You:
      </p>

      <p className="text-white text-[14px] break-words mb-2">
        {his.user}
      </p>

      <p className="text-blue-400 text-[14px] font-semibold">
        Assistant:
      </p>

      <p className="text-white text-[14px] break-words">
        {his.ai}
      </p>

    </div>

  ))}

</div>
        </div>

      </div>
    )}

   
    <div className="w-[90%] max-w-[500px] aspect-[5/4] flex justify-center items-center overflow-hidden rounded-[40px] shadow-lg mt-10">
      <img
        src={userData?.assistantImage}
        alt=""
        className="h-full w-full object-cover"
      />
    </div>

  
    <h1 className="text-white text-[20px] md:text-2xl font-semibold">
      I'm {userData?.assistantName}
    </h1>

    
    {!aiText && (
      <img src={user} alt="user-image" className="w-28 md:w-40" />
    )}

    {aiText && (
      <img src={ai} alt="ai-image" className="w-28 md:w-40" />
    )}

   
   <div className="hide-scrollbar w-full max-w-2xl flex flex-col gap-3 mt-4 px-2 overflow-y-auto max-h-[250px]">

  {messages.map((msg, index) => (
    <div
      key={index}
      className={`max-w-[80%] px-5 py-3 rounded-3xl text-white text-[15px] shadow-lg backdrop-blur-md
  ${msg.sender === "user"
          ? "bg-gradient-to-r from-green-500 to-green-700 self-end"
          : "bg-gradient-to-r from-blue-500 to-blue-700 self-start"
        }`}
    >
      {msg.text}
    </div>
  ))}

  <div ref={chatEndRef}></div>

</div>

    
    <button
      onClick={toggleListening}
      className={`text-white px-5 py-3 rounded-full mt-2 transition-all duration-300
  ${listening
          ? "bg-red-600 shadow-[0_0_30px_red] scale-105"
          : "bg-blue-600 hover:bg-blue-700"
        }`}
    >
      {listening ? "Stop Listening" : "Start Listening"}
    </button>

  </div>

  
)}
export default Home