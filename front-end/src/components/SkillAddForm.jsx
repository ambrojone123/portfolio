import { useRef, useState } from 'react';
import './SkillAddForm.css';
import axios from 'axios';

export function SkillAddForm() {
  const fileInputRef = useRef(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [imageFile, setImageFile] = useState({})
  const [skillName, setSkillName] = useState('')
  const [description, setDescription] = useState('')
  const [progress, setProgress] = useState('')


  const handleDivClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];


    if (file && file.type.startsWith('image/')) {
      setImageSrc(URL.createObjectURL(file))
      setImageFile(file)
    }
  };



  function addNewSkill() {

    const formData = new FormData();
    formData.append('Image', imageFile); // Make sure imageFile is a Blob/File
    formData.append('Name', skillName);
    formData.append('description', description);
    formData.append('progress', progress);

    


    axios.post('http://localhost:3000/addSkill',formData).then((res) => {
      console.log(res.data)
    }).catch((err) => {
      console.log(err)
    })
  }

  return (
    <div className="skillAddMainSection">
      <h1>Add new skill</h1>
      <div className="skillAddForm">
        <div className="left">
          <div
            className="addImageSection"
            onClick={handleDivClick}
            style={{
              cursor: 'pointer',
              border: '2px dashed #ccc',
              textAlign: 'center',
              minHeight: '150px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden'
            }}
          >
            {imageSrc ? (
              <img
                src={imageSrc}
                alt="Uploaded"
                style={{ maxWidth: '100%', maxHeight: '100%' }}
              />
            ) : (
              <span>Upload an image</span>
            )}
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </div>
        </div>

        <div className="right">
          <label>Skill name :-</label> <br />
          <input type="text" onChange={(e) => { setSkillName(e.target.value) }} /> <br />

          <label>Skill description :-</label> <br />
          <textarea type="text" onChange={(e) => { setDescription(e.target.value) }} /> <br />

          <label>Your progress :-</label> <br />
          <input type="text" onChange={(e) => { setProgress(e.target.value) }} /> <br />

          {/* <label>Skill status :-</label> <br />
          <input type="text" onChange={(e)=>{}}/> <br /> */}

          <div className="add-buttons">
            <button>Cancel</button>
            <button onClick={addNewSkill}>Add Skill</button>
          </div>
        </div>
      </div>
    </div>
  );
}
