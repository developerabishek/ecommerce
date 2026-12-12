import mongoose from "mongoose"

const connectDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("database connected!")
    } catch (error) {
        console.log(error.message)
    }
}

export { connectDatabase }