import monggose from "mongoose";

export const connectDB = async () => {
    try {
        await monggose.connect(process.env.MONGO_URI);

        console.log("MONGODB CONNECTED SSUCESSFULLY")
    } catch (error) {
        console.error("Error connecting to MONGODB", error);
        process.exit(1);
    }
}