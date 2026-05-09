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
        // user.history = []
        // await user.save()
        // user.history.push(command)
        // await user.save()
        const userName = user.name
        const assistantName = user.assistantName
        const result =await geminiResponse(command,assistantName,userName)
            if (!result) {
            return res.status(200).json({
                type: 'general',
                response: "I'm busy right now, please try again in a moment."
            })
        }
    let geminiResult = result

// Step 1: if string → clean + parse
if (typeof geminiResult === "string") {
    geminiResult = geminiResult
        .replace(/```json|```/g, "")
        .trim()

    try {
        geminiResult = JSON.parse(geminiResult)
    }
    
    catch (err) {
        console.log("JSON parse failed:", geminiResult)
        return res.status(500).json({
            type: "general",
            response: "AI returned invalid format"
        })
    }
}

// Step 2: if still invalid
if (!geminiResult || typeof geminiResult !== "object") {
    return res.status(200).json({
        type: "general",
        userInput: "unknown",
        response: "I'm having trouble understanding that right now."
    })
}
        const type = geminiResult.type
        const input = geminiResult.userInput?.toLowerCase() || ""

       switch(type){

    case 'get_date': {

        const response = `Current date is ${moment().format("YYYY-MM-DD")}`

        user.history.push({
            user: command,
            ai: response
        })

        await user.save()

        return res.json({
            type,
            userInput: geminiResult.userInput,
            response
        })
    }

    case 'get_time': {

        const response = `Current time is ${moment().format("hh:mm:A")}`

        user.history.push({
            user: command,
            ai: response
        })

        await user.save()

        return res.json({
            type,
            userInput: geminiResult.userInput,
            response
        })
    }

    case 'get_day': {

        let response = ""

        if (input.includes("tomorrow")) {
            response = `Tomorrow is ${moment().add(1, "days").format("dddd")}`
        }

        else if (input.includes("yesterday")) {
            response = `Yesterday was ${moment().subtract(1, "days").format("dddd")}`
        }

        else {
            response = `Today is ${moment().format("dddd")}`
        }

        user.history.push({
            user: command,
            ai: response
        })

        await user.save()

        return res.json({
            type,
            userInput: geminiResult.userInput,
            response
        })
    }

    case 'get_month': {

        const response = `Current month is ${moment().format("MMMM")}`

        user.history.push({
            user: command,
            ai: response
        })

        await user.save()

        return res.json({
            type,
            userInput: geminiResult.userInput,
            response
        })
    }

    case 'google_search':
    case 'youtube_search':
    case 'youtube_play':
    case 'general':
    case 'calculator_open':
    case 'instagram_open':
    case 'facebook_open':
    case 'weather_show': {

        user.history.push({
            user: command,
            ai: geminiResult.response
        })

        await user.save()

        return res.json({
            type,
            userInput: geminiResult.userInput,
            response: geminiResult.response,
        })
    }

    default:
        return res.status(400).json({
            response: "I didn't understand that command."
        })
}
    }
    catch(error){
        console.log(error)
        return res.status(500).json({response:"Ask assistant errror"})
    }
}