import './ProjectSection.css'
import image from '../../public/pexels-iriser-1800456-removebg-preview.png'
import { useState } from 'react'
import { AddNewProject } from './ProjectAddFrom'
import { ShowNewProject } from './ShowProject'
import axios from 'axios'
import { useEffect } from 'react'

export function Project({ adminId, setAddProject, AddProject }) {
    const [showIcon, setShowIcons] = useState(false)
    const [ShowProject, setShowProject] = useState(false)
    const [selectProject, setSelectProject] = useState()

    const [projects, setProjects] = useState([])
    console.log(projects, 'projectsprojectsprojectsprojects')


    useEffect(() => {
        axios.get(`http://localhost:3000/getProject`).then((res) => {
            setProjects(res.data.Projects)
        })
    }, [])

    return (
        <section class="project-section" id="project-section">
            <h1>My <span>projects</span></h1>
            {/* <div className="searchBar">
                <div class="search-container">

                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
                    </svg>

                    <input type="text" class="search-input" placeholder="Search all templates..." />
                </div>
            </div> */}

            <div class="projects">
                <div class="carousel-container">
                    {projects.map((project, index) => {
                        return <div class="card" onClick={() => { setShowProject(true), setSelectProject(project) }}>
                            {adminId == null ? '' : showIcon == true ?
                                <>
                                    <i class="bi bi-pencil-fill"></i>
                                    <i class="bi bi-trash3-fill"></i>
                                </> : ''}
                            <img src={project.imageURL} alt="Website Design" />
                            <div class="card-content">
                                <h3>Dashboard Design</h3>
                                <p>Web Design, App Design</p>
                                <button class="arrow-btn"><i class="bi bi-arrow-right"></i></button>
                            </div>
                        </div>
                    })}


                    {adminId == null ? '' : <div onClick={() => { setAddProject(true) }} class="add-project">
                        <i class="bi bi-plus-circle"></i>
                        <div class="card-content">
                            <h3>add new project</h3>

                        </div>
                    </div>}



                    {AddProject == true ? <AddNewProject /> : ''}
                    {ShowProject == true ? <ShowNewProject setShowProject={setShowProject} selectProject={selectProject} /> : ''}

                </div>

            </div>
            <div className="pageSplit">
                <i class="bi bi-chevron-left"></i>
                <span>1</span>
                <span>2</span>
                <span>3</span>
                <i class="bi bi-chevron-right"></i>
            </div>
        </section>
    )
}