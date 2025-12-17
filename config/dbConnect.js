const mongoose = require("mongoose")
require("dotenv").config();


const connectDB = async()=>{
    try {

        // Connect to mongodb
        await mongoose.connect(process.env.MONGO_URI)

        console.log("DB connect successfullly!")
        
    } catch (error) {

        console.log(error)
        
    }
}

module.exports = connectDB






