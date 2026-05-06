import mongoose from "mongoose"

const connectDb = async ()=>{
    console.log("connectDb function called")
    try{
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("Database Connected")
    }catch(error){
        console.log(error)
    }
}

export default connectDb