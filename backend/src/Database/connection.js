import mongoose from "mongoose";

const dbConnection = async (req, res) => {
    try {
        const connectionInstance = await mongoose.connect(process.env.MONGO_URL);
        console.log("Database connected successfully!! host: ", connectionInstance.connection.host);
    } catch (error) {
        console.error("Connection to database Failed: ", error);
        process.exit(1);
    }
}

export default dbConnection;