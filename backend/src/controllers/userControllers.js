import User from "../models/User.js"

export async function getAllUser(req, res){
    try {
        const user = await User.find();
        res.status(200).json(user);
    } catch (error) {
        console.error("error on getAllUser controller", error);
        res.status(500).json("Internal server error")
    }
}

export async function createUser(req, res){
    try {
        const {
            fName,
            mName,
            lName,
            email,
            phone,
            userLevel, 
            status, 
            password
        } = req.body;
        const newUser = new User ({
            fName,
            mName,
            lName,
            email,
            phone,
            userLevel, 
            status, 
            password
        });
        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
    } catch (error) {
        console.error("error on createUser controller", error);
        res.status(500).json("Internal server error")
    }
}

export async function updateUser(req, res){
    try {
        const {
            fName,
            mName,
            lName,
            email,
            phone,
            userLevel, 
            status, 
            password
        } = req.body;
        const upadatedUser = await User.findByIdAndUpdate(req.params.id, {
            fName,
            mName,
            lName,
            email,
            phone,
            userLevel, 
            status, 
            password
            },{
                new:true,
            }
        );
        if (!upadatedUser) return res.status(404).json({message: "404 User not found"});

        res.status(201).json(upadatedUser);
        
    } catch (error) {
        console.error("error on updateUser controller", error);
        res.status(500).json("Internal server error")
    }
}

export async function deleteUser(req, res){
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);
        if (!deletedUser) return res.status(404).json({message: "404 User not found"});

        res.status(201).json({message: "Position deleted"});
    } catch (error) {
        console.error("error on deleteUser controller", error);
        res.status(500).json("Internal server error")
    }
}