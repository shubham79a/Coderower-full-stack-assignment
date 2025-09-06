import mongoose from "mongoose";

const ConfigurationSchema = new mongoose.Schema({
    configId: {
        type: String,
        required: true,
        unique: true
    },
    arrayData: {
        type: [[String]],
        required: true
    },
    remark: {
        type: String,
        default: ""
    }
},
    {
        timestamps: true
    }
);

const Configuration = mongoose.model("Configuration", ConfigurationSchema);

export default Configuration;