import { useRef, useState } from 'react';
import './ProjectAddFrom.css';
import axios from 'axios';

export function AddNewProject() {
  const fileInputRef = useRef(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [imageFile, setImageFile] = useState({})
  const [projectName, setProjectName] = useState('')
  const [projectDescription, setProjectDescription] = useState('')
  const [languages, setLanguages] = useState('')
  const [projectType, setProjectType] = useState('')
  const [liveURL, setLiveURL] = useState('')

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

  function addNewProject() {

    const formData = new FormData();
    formData.append('imageFile', imageFile); 
    formData.append('Name', projectName);
    formData.append('description', projectDescription);
    formData.append('languages', languages);
    formData.append('projectType', projectType);
    formData.append('liveURL', liveURL);
    console.log(formData,'pari')


    axios.post('http://localhost:3000/addProject', formData).then((res) => {
      console.log(res.data)
    }).catch((err) => {
      console.log(err)
    })
  }

  return (
    <div className="projectAddMainSection">
      <h1>Add new project</h1>
      <div className="projectAddForm">
        <div className="left">
          <div
            className="projectAddImageSection"
            onClick={handleDivClick}
            style={{
              cursor: 'pointer',
              border: '2px dashed #ccc',
              textAlign: 'center',
              minHeight: '150px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {imageSrc ? (
              <img
                src={imageSrc}
                alt="Uploaded"
                style={{ maxWidth: '100%', maxHeight: '100%' }}
              />
            ) : (
              <span>Upload a image</span>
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
          <label htmlFor="">project name :-</label> <br />
          <input type="text" name="" id="" onChange={(e) => { setProjectName(e.target.value) }} />
          <label htmlFor="">project discription :-</label> <br />
          <textarea type="text" name="" id="" onChange={(e) => { setProjectDescription(e.target.value) }} />
          <label htmlFor="">Languages :-</label> <br />
          <input type="text" name="" id="" onChange={(e) => { setLanguages(e.target.value) }} />
          <label htmlFor="">Project Type :-</label> <br />
          <input type="text" name="" id="" onChange={(e) => { setProjectType(e.target.value) }} />
          <label htmlFor="">Live URL :-</label> <br />
          <input type="text" name="" id="" onChange={(e) => { setLiveURL(e.target.value) }} />
          <div className="add-buttons">
            <button>Cancel</button>
            <button onClick={addNewProject}>Add Skill</button>
          </div>
        </div>
      </div>
    </div>
  );
}
