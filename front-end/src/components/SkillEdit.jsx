import './SkillEdit.css'

export function SkillEdit(){
    return <div className="skillAddMainSection">
            <h1>Edit skill</h1>
            <div className="skillAddForm">
                <div className="left">
                    {/* <h2>upload imge</h2> */}
                    <div className="addImageSection">
                        <span>Upload a image</span>
                    </div>
                </div>
                <div className="right">
                    {/* <h2>upload imge</h2> */}
                    <label htmlFor="">Skill name :-</label> <br />
                    <input type="text" name="" id="" />
                    <label htmlFor="">skill discription :-</label> <br />
                    <input type="text" name="" id="" />
                    <label htmlFor="">your skill :-</label> <br />
                    <input type="text" name="" id="" />
                    <label htmlFor="">skill status :-</label> <br />
                    <input type="text" name="" id="" />
                    <div className="add-buttons">
                        <button>Cancel</button>
                        <button>Edit Skill</button>
                    </div>
                </div>
            </div>
        </div>
}