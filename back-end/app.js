import express from 'express'
import { addAdmin, LoginAdmin } from './Controller/adminController.js';
import mongoose from 'mongoose';
import cors from 'cors';
import { addSkill, getSckills } from './Controller/skillController.js';
import multer from 'multer';
import dotenv from 'dotenv';
import { addProject, findAProject, getProject } from './Controller/ProjectController.js';
import { v2 as cloudinary } from 'cloudinary';

dotenv.config();

// Setup memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage });



cloudinary.config({
    cloud_name:'dwsolqzu1',
    api_key: '695346127582125',
    api_secret: 'lkzJ48KL1V0nCmkBljfDBcoo8kM'
});
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(cors());
mongoose.connect('mongodb://localhost:27017/portfolio')
    .then(() => console.log('MongoDB connected successfully!'))
    .catch((err) => console.error('MongoDB connection error:', err));


app.post('/addAdmin', addAdmin);
app.post('/loginAdmin', LoginAdmin);
app.post('/addSkill', upload.single('Image'), addSkill);
app.get('/getSckills',getSckills)
app.post('/addProject', upload.single('imageFile'), addProject)
app.get('/getProject',getProject)
app.get('/findAProject',findAProject)


app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});