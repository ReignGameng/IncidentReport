import Position from "../models/Position.js";

export async function getAllPosition(req, res){
    try {
        const position = await Position.find();
        res.status(200).json(position);
    } catch (error) {
        console.error("error on getAllPosition controller", error);
        res.status(500).json("Internal server error")
    }
}

export async function createPosition(req, res){
    try {
        const {positionName, positionDescription} = req.body;
        const newPosition = new Position ({
            positionName, 
            positionDescription
        });
        const savedPosition = await newPosition.save();
        res.status(201).json(savedPosition);
    } catch (error) {
        console.error("error on createPosition controller", error);
        res.status(500).json("Internal server error")
    }
}

export async function updatePosition(req, res){
    try {
        const {positionName, positionDescription} = req.body;
        const upadatedPosition = await Position.findByIdAndUpdate(req.params.id, {
                positionName, 
                positionDescription
            },{
                new:true,
            }
        );
        if (!upadatedPosition) return res.status(404).json({message: "404 Position not found"});

        res.status(201).json(upadatedPosition);
        
    } catch (error) {
        console.error("error on updatePosition controller", error);
        res.status(500).json("Internal server error")
    }
}

export async function deletePosition(req, res){
    try {
        const deletedPosition = await Position.findByIdAndDelete(req.params.id);
        if (!deletedPosition) return res.status(404).json({message: "404 Position not found"});

        res.status(201).json({message: "Position deleted"});
    } catch (error) {
        console.error("error on deletePosition controller", error);
        res.status(500).json("Internal server error")
    }
}