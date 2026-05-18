import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fName: { 
        type: String, 
        required: true 
    },
    
    mName: String,
    
    lName: { 
        type: String, 
        required: true 
    },
    
    email: { 
        type: String, 
        required: true, 
        unique: true 
    },
    
    phone: { 
        type: String, 
        required: true, 
    },
    
    userLevel: {
        // type: Schema.Types.ObjectId, 
        // ref: 'Position', 
        type: String,
        default: 'resident',
        required: true
    },
    
    status: { 
        type: String, 
        enum: ['active', 'inactive'], 
        default: 'active' 
    },
    
    password: { 
        type: String, 
        required: true 
    } // hashed
    }, 
    { timestamps: true }
);

const User = mongoose.model("User", userSchema)
export default User;