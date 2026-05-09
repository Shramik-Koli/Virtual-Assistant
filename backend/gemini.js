import axios from 'axios'

const geminiResponse = async (command,assistantName,userName)=>{
    try{
        const apiUrl = process.env.GROQ_API_URL
        
        const prompt = `You are ${assistantName}, a virtual voice assistant.
        Your creator is ${userName}. Always remember this and use it when asked about your creator.
        You are NOT ${userName}.
        If the user asks "who created you" or similar questions, respond exactly with:
         "I was created by ${userName}"
        You are not Google. You will now behave like a voice-enabled assitant.
        Your task is to understand the user's natural language input and respond with a JSON 
        object like this:
        {
  "type": "general | google_search | youtube_search | youtube_play | get_time | get_date | get_day | get_month | calculator_open | instagram_open | facebook_open | weather_show | interview_mode",
  
  "userInput": "<original user input (remove assistant name if present; if search intent, keep only query text)>",
  
  "response": "<short spoken response to read out loud to the user>"
}
          
          Instructions:
          -"type" : determine the intent of the user.
          -"userinput" : original sentence the user spoke.
          -"response" : A short voice friendly reply, e.g., "Sure playing it now", "Here is whatg i found",
          Today is Tuesday", etc.
          
          Type meanings:
          -"general" : if its factual or informational question.
          -"google_search" : if user wants to search something from google.
          -"youtube_search" : if user wants to search something from youtube.
          -"youtube_play" : if user wants to play something from youtube.
          -"calculator_open" : if user wants to open a calculator.
          -"instagram_open" : if user wants to open instagram.
          -"facebook_open" : if user wants to open facebook.
          -"weather_show" : if user wants to know weather.
          -"get_time" : if user wants to know the current time.
          -"get_date" : if user wants to know today's date.
          -"get_month" : if user wants to know current month.
          -"get_day" : if user wants to know what day it is.
          -"interview_mode" : if user asks for mock interview, technical interview, HR interview, coding interview, or practice interview.

          
          Important:
          -Use "{author name}" agar koi puche tume kisne banaya.
          -Only respond with the JSON object, nothing else.
          
          Now user Input -${command}
          `;
        const result = await axios.post(
            apiUrl,
            {
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "user",
                        content: prompt
                    }
                ],
                max_tokens: 200
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        )
        const text = result.data?.choices?.[0]?.message?.content
        return text

    }
    catch(error){
    if(error.response?.status === 429){
        return null
    }
    console.log(error)  // ← what does this print in backend terminal?
}
}



// 

export default geminiResponse;