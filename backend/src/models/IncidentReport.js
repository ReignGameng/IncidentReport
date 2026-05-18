import mongoose from "mongoose";

// const imageSubSchema = new mongoose.Schema({
//     url: { 
//         type: String, 
//         required: true 
//     }
//     }, 
//     { timestamps: true}, 
//     { _id: false }
// );

// const videoSubSchema = new mongoose.Schema({
//     url: { 
//         type: String, required: true 
//     }
//     },
//     { timestamps: true}, 
//     { _id: false }
// );

// const incidentresponderSubSchema = new mongoose.Schema({
//     official: { 
//         type: Schema.Types.ObjectId, 
//         ref: 'Official', required: true 
//     },
//     }, { timestamps: true}, 
//     { _id: false }
// );

const incidentreportSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true 
    },

    description: String,

    peopleInvolved: [String],

    location: { 
        type: String, 
        required: true 
    },

    category: { 
        // type: Schema.Types.ObjectId, 
        // ref: 'TypeOfIncident', 
        type: String,
        required: true 
    },

    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected', 'in progress', 'closed'],
        default: 'pending'
    },

    reportedBy: { 
        //type: Schema.Types.ObjectId, 
        //ref: 'User', 
        type: String,
        required: true 
    },

    approvedBy: { 
        // type: Schema.Types.ObjectId, 
        // ref: 'Official' 
    }, // Only officials approve

    approvedAt: Date,

    remarks: String,

    // images: [ImageSubSchema],
    // videos: [VideoSubSchema],
    // responders: [IncidentResponderSubSchema]
    }, 
    { timestamps: true}
)

const IncidentReport = mongoose.model("IncidentReport", incidentreportSchema)
export default IncidentReport;





