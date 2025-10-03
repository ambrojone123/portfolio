import mongoose from "mongoose";

const skillSchema = new mongoose.Schema({
    imageURL: {
        type: String,
        required: true
    },
    SkillName: {
        type: String,
        required: true,
        unique: true
    },
    SkillDescription: {
        type: String,
        required: true
    },
    Skillprogress: {
        type: Number,
        required: true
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

export const Skill = mongoose.model('skillCollection', skillSchema);


