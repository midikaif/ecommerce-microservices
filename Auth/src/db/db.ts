import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
    try{
        const mongoURI = process.env.MONGO_URI;

        if(!mongoURI){
            throw new Error("MONGO_URI environment variable is not defined.");
        }

        const conn = await mongoose.connect(mongoURI);

        console.log(`MongoDB Connected: ${conn.connection.host}`)
    } catch (err){
        console.error(`Error connecting to MongoDB: ${(err as Error).message}`);
        process.exit(1);
    }
}

export default connectDB;