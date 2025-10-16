const mongoose = require('mongoose')

const connectDB = async () => {
    try{
        // const connection = await mongoose.connect('mongodb://127.0.0.1:27017/practice1')
        const connection = await mongoose.connect(process.env.MONGO_URL)
        if(connection){
        console.log("your connection is established")
        }
    }catch(err){
        console.log("Database Connection",err)
    }
}

module.exports = connectDB