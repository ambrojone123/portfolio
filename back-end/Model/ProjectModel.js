import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
    imageURL: {
        type: String,
        required: true
    },
    ProjectName: {
        type: String,
        required: true,
        unique: true
    },
    ProjectDescription: {
        type: String,
        required: true
    },
    Languages: {
        type: String,
        required: true
    },
    projectType: {
        type: String,
        required: true
    },
    liveURL: {
        type: String,
    },
    CreateDate: {
        type: Date,
        default: Date()
    },
    isDelete:{
         type: Boolean,
        default: false
    }

});

export const Project = mongoose.model('projectCollection', ProjectSchema);


