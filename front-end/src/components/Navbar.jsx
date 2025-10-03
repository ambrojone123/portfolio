import { useState } from 'react'
import './Navbar.css'

export function Navbar({ adminId }) {
    const [NameEditIcon, setNameEditIcon] = useState(false)

    function gotoLogin() {
        window.location = '/login'
    }
    function LogOut() {
        localStorage.clear()
    }
    return (
        <header class="navbar">
            <div class="logo">Shibil!</div>
            <nav>
                <a href="#home-section" class="nav-link">Home</a>
                <a href="#about-section" class="nav-link">About</a>
                <a href="#skills-section" class="nav-link">Skills</a>
                <a href="#project-section" class="nav-link">Project</a>
                <a href="#contact-section" class="nav-link">Contact</a>
            </nav>
           {adminId==undefined? <button class="log-in-btn" onClick={gotoLogin}>LOG IN</button>:
            <button class="log-in-btn" onClick={LogOut}>LOG OUT</button>}
        </header>
    )
}