import { Skill } from "../Model/SkillModel.js";
import { v2 as cloudinary } from "cloudinary";

export const addSkill = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image file provided" });
    }

    const { Name, description, progress } = req.body;

    // Upload image buffer to Cloudinary using upload_stream
    const uploadStream = cloudinary.uploader.upload_stream(
      { resource_type: "image", folder: "skills" }, // optional folder
      async (error, result) => {
        if (error) {
          console.error("Error uploading to Cloudinary:", error);
          return res.status(500).json({ error: "Error uploading to Cloudinary" });
        }

        try {
          // Save skill info to MongoDB (assuming Skill.insertOne returns a Promise)
          await Skill.insertOne({
            imageURL: result.secure_url,
            SkillName: Name,
            SkillDescription: description,
            Skillprogress: progress,
          });

          res.status(201).json({ message: "Skill added successfully", imageURL: result.secure_url });
        } catch (dbError) {
          console.error("DB Error:", dbError);
          res.status(500).json({ error: "Error saving skill data" });
        }
      }
    );

    uploadStream.end(req.file.buffer); // Send the buffer to Cloudinary

  } catch (error) {
    console.error("Unexpected error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};


export const getSckills =async (req,res)=>{
    const data =await Skill.find({})
    console.log(data)
    res.json({skills:data})
}
