import { useState } from 'react'
import { About } from '../components/AboutSection'
import { Contact } from '../components/ContactSection'
import { Footer } from '../components/Footer'
import { Home } from '../components/HomeSection'
import { Navbar } from '../components/Navbar'
import { Project } from '../components/ProjectSection'
import { Skills } from '../components/SkillsSection'
import './HomePage.css'

export function HomePage() {
    const [adminId,setAdminId]=useState(null)
    const [AddSkill,setAddSkill]=useState(false)
    const [AddProject,setAddProject]=useState(false)
    
    return (
        <>
        <Navbar adminId={adminId}/>
        <Home setAdminId={setAdminId}/>
        <About/>
        <Skills setAddSkill={setAddSkill} AddSkill={AddSkill} adminId={adminId}/>
        <Project adminId={adminId} AddProject={AddProject} setAddProject={setAddProject}/>
        <Contact adminId={adminId}/>
        <Footer adminId={adminId}/>
        </>
    )
}