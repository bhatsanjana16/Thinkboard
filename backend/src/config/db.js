import mongoose from "mongoose";

export const connectDB = async () => {
    try {
       await mongoose.connect(process.env.MONGO_URL);
       console.log("MONGODB CONNECTED SUCCESSFULLY");
       
    } catch(error) {
        console.log("Error connecting to MONGODB", error);
        process.exit(1); //Exit wit failure, if it is 0 then it is success and in try block
        
    }
}