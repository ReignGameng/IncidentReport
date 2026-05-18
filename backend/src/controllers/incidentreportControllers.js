import IncidentReport from "../models/IncidentReport.js";

export async function getAllIncidentReport(req, res){
    try {
        const incidentreports = await IncidentReport.find();
        res.status(200).json(incidentreports);
    } catch (error) {
        console.error("error on getAllIncidentReport controller", error);
        res.status(500).json("Internal server error")
    }
}

export async function getOneIncidentReport(req, res){
    try {
        const incidentreports = await IncidentReport.findById(req.params.id);
        if (!incidentreports) return res.status(404).json({ message: "Incident Report not found!" });
        res.json(incidentreports);
    } catch (error) {
        console.error("error on getAllIncidentReport controller", error);
        res.status(500).json("Internal server error")
    }
}

export async function createIncidentReport(req, res){
    try {
        const {title, 
            reportedBy, 
            location, 
            category, 
            description,
            peopleInvolved,
            status,
            approvedBy,
            approvedAt,
            remarks} = req.body;
        const newIncidentReport = new IncidentReport ({
            title,
            location,
            category,
            reportedBy,
            description,
            peopleInvolved,
            status,
            approvedBy,
            approvedAt,
            remarks,
        });
        const savedIncidentReport = await newIncidentReport.save();
        res.status(201).json(savedIncidentReport);
    } catch (error) {
        console.error("error on createIncidentReport controller", error);
        res.status(500).json("Internal server error")
    }
}

export async function updateIncidentReport(req, res){
    try {
        const {title, reportedBy, location, category} = req.body;
        const upadatedIncidentReport = await IncidentReport.findByIdAndUpdate(req.params.id, {
                title, 
                reportedBy, 
                location, 
                category
            },{
                new:true,
            }
        );
        if (!upadatedIncidentReport) return res.status(404).json({message: "404 incident report not found"});

        res.status(201).json(upadatedIncidentReport);
        
    } catch (error) {
        console.error("error on updateIncidentReport controller", error);
        res.status(500).json("Internal server error")
    }
}

export async function deleteIncidentReport(req, res){
    try {
        const deletedIncidentReport = await IncidentReport.findByIdAndDelete(req.params.id);
        if (!deletedIncidentReport) return res.status(404).json({message: "404 incident report not found"});

        res.status(201).json({message: "incident deleted"});
    } catch (error) {
        console.error("error on deleteIncidentReport controller", error);
        res.status(500).json("Internal server error")
    }
}