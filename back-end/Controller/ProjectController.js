import { Project } from "../Model/ProjectModel.js";
import { v2 as cloudinary } from "cloudinary";

export const addProject = async (req, res) => {
  try {
    if (!req.file) {
      return res.json({ error: "No image file provided" });
    }

    const { Name, description, languages, projectType, liveURL } = req.body;


    const uploadStream = cloudinary.uploader.upload_stream(
      { resource_type: "image", folder: "projects" },
      async (error, result) => {
        if (error) {
          console.error("Cloudinary upload error:", error);
          return res.json({ error: "Failed to upload image" });
        }

        
        try {
          await Project.insertOne({
            imageURL: result.secure_url,
            ProjectName: Name,
            ProjectDescription: description,
            Languages: languages,
            projectType,
            liveURL,
          });

          res.json({ message: "Project added successfully", imageURL: result.secure_url });
        } catch (error) {
          console.error(error);
          res.json({ error: "Failed to save project" });
        }
      }
    );

    uploadStream.end(req.file.buffer);
  } catch (error) {
    console.error("Unexpected error:", error);
    res.json({ error: "Internal server error" });
  }
};


export const getProject =async(req,res)=>{
  const data =await Project.find({})
  res.json({Projects:data})
}


export const findAProject =(req,res)=>{
  
}