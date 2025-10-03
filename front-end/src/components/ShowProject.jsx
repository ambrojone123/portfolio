import './ShowProject.css'

export function ShowNewProject({ selectProject,setShowProject }) {


    return (
        <div className="ShowProjectSection">
             <i class="bi bi-x-circle" onClick={()=>{
                setShowProject(false)
             }}></i>
            <div class="container">
               
                

                   <div className="imageContainer">
                     <img src={selectProject.imageURL} alt="Mobile UI Mockup" />
                   </div>
                    <div class="card-content">
                        
                        <h3>To DO App</h3>
                        <p>Project Type :- <span>website</span></p>
                        <p>Live URL:-  <a href={selectProject.liveURL} target="_blank">{selectProject.liveURL} </a></p>
                    </div>
                    
                {/* </div> */}
                {/* <div class="right"> */}
                    <h1>To Do App</h1>
                    <h2>Description:-</h2>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>



                    <div class="details">

                        <div className="features">
                            <h2>Main Features</h2>
                            <ul>
                                <li>Use Latest Node Version</li>
                                <li>Use Latest Node Version</li>
                                <li>Use Latest Node Version</li>
                                <li>Use Latest Node Version</li>
                                <li>Use Latest Node Version</li>
                                <li>Use Latest Node Version</li>
                                <li>Use Latest Node Version</li>
                                <li>Use Latest Node Version</li>
                            </ul>
                        </div>

                        {/* <p><strong>Type:</strong> Website</p> */}
                        <div className="technologies">
                            <h2>Languages:-</h2>
                            <ul>
                                <li>PHP</li>
                                <li>HTML</li>
                                <li>CSS</li>
                                <li>JS</li>
                                <li>JS</li>
                                <li>JS</li>
                                <li>JS</li>
                                <li>JS</li>
                                <li>JS</li>
                                <li>JS</li>
                            </ul>
                        </div>
                        <div className="actionBar">
                            <button className='edit'><i class="bi bi-pencil-fill"></i>Edit</button>
                            <button className='delete'><i class="bi bi-trash3-fill"></i>Delete</button>
                        </div>

                      
                        
                    </div>
                {/* </div> */}
            </div>
        </div>
    )
}