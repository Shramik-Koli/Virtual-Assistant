import { response } from "express"
import geminiResponse from "../gemini.js"
import User from "../models/user.model.js"
import moment from "moment/moment.js"

export const getCurrentUser = async (req,res)=>{
    try{
        const userId = req.userId
        const user = await User.findById(userId).select("-password")
        if(!user){
            return res.status(400).json({message:"User Not Found"})
        }
        return res.status(200).json(user)

        
    }
    catch(error){
        console.log(error)
        return res.status(400).json({message:"Get current user error"})
    }

}

export const updateAssitant = async (req,res)=>{
    try{
        const {assistantName, imageUrl}=req.body
        let assistantImage;

        if(req.file){
            assistantImage = await uploadOnCloudinary(req.file.path)
        }
        else{
            assistantImage = imageUrl
        }

        const user = await User.findByIdAndUpdate(req.userId,{
            assistantName,assistantImage
        },{new:true}).select("-password")
        return res.status(200).json(user)
    }
    catch(error){
    return res.status(400).json({message:"Update assistant error"})
    }
}

export const askToAssitant = async (req,res)=>{
    try{
        const{command} = req.body
        const user = await User.findById(req.userId)
        const userName = user.name
        const assistantName = user.assistantName
        const result =await geminiResponse(command,userName,assistantName)

        const jsonMatch = result.match(/{[\s\S]*}/)
        if(!jsonMatch){
            return res.status(400).json({response:"Sorry, i cant understand"})
        }

        const geminiResult = JSON.parse(jsonMatch[0])
        const type = geminiResult.type

        switch(type){
            case 'get_date' :
                return res.json({
                    type,
                    userInput:geminiResult.userInput,
                    response:`current date is ${moment().format("YYYY-MM-DD")}`
                })
            case 'get_time' :
                return res.json({
                    type,
                    userInput:geminiResult.userInput,
                    response:`current time is ${moment().format("hh:mm:A")}`
                })
            case 'get_day' :
                return res.json({
                    type,
                    userInput:geminiResult.userInput,
                    response:`Today is ${moment().format("dddd")}`
                })
            case 'get_month' :
                return res.json({
                    type,
                    userInput:geminiResult.userInput,
                    response:`Current month is ${moment().format("MMMM")}`
                })
            case 'google_search':
            case 'youtube_search':
            case 'youtube_play':
            case 'general':
            case 'calculator_open':
            case 'instagram_open':
            case 'facebook_open':
            case 'weather_show':
                return res.json({
                    type,
                    userInput:geminiResult,
                    response: geminiResult.response,
                })

            default:
                return res.status(400).json({response: "I didn't understand that command."})
            
        }
    }
    catch(error){
        console.log(error)
        return res.status(500).json({response:"Ask assistant errror"})
    }
}