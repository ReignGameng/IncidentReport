import mongoose from "mongoose";

const positionSchema = new mongoose.Schema({
    positionName: { 
        type: String, 
        required: true, 
        unique: true 
    }, // e.g. "Barangay Captain"

    positionDescription: String

    }, 
    { timestamps: true }
);

const Position = mongoose.model("Position", positionSchema)
export default Position;