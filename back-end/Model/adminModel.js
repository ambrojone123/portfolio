import mongoose from "mongoose";

const AdminSchema = new mongoose.Schema({
    adminName: {
        type: String,
        required: true
    },
    emailId: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
});

export const Admin = mongoose.model('adminCollection', AdminSchema);


