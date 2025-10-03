import { useState } from 'react'
import './SkillSection.css'
import { SkillAddForm } from './SkillAddForm'
import { SkillEdit } from './SkillEdit'
import { useEffect } from 'react'
import axios from 'axios'

export function Skills({ adminId, AddSkill, setAddSkill }) {
    const [showIcon, setShowIcons] = useState(false)
    const [skillEdit, setSkillEdit] = useState(false)
    const [skills, setSkills] = useState([])
    console.log(skills, 'skillsskillsskillsskills')


    useEffect(() => {
        axios.get(`http://localhost:3000/getSckills`).then((res) => {
            setSkills(res.data.skills)
        })
    }, [])
    return (
        <section className="skills-section" id="skills-section">
            <h1>My <span>Skills</span></h1>

            <section class="categories">

                <div class="filter-buttons">
                    <button class="active">All</button>
                    <button>Front-end</button>
                    <button>Data Base</button>
                    <button>Back-end</button>
                    <button>Other</button>
                    <button>Language</button>
                    {/* <button>Branding</button>
                    <button>Case Studies</button> */}
                </div>
            </section>

            <div className="skills-grid" onMouseEnter={() => { setShowIcons(true) }} onMouseLeave={() => { setShowIcons(false) }}>
                {skills.map((skill, index) => {
                    return <div className="skill-box">


                        <img src={skill.imageURL} alt="HTML" />
                        <p>{skill.SkillName}</p>
                        <div className="percentage">
                            <div style={{ width: `${skill.Skillprogress}%` }} className="current"></div>
                        </div>
                        <span>{skill.Skillprogress}%</span>
                    </div>
                })}

                {adminId == null ? "" : <div className="skill-add" onClick={() => { setAddSkill(true) }}>
                    <i class="bi bi-plus-circle"></i>
                    <p>Add New Skill</p>

                </div>}
            </div>
            <div className="pageSplit">
                <i class="bi bi-chevron-left"></i>
                <span>1</span>
                <span>2</span>
                <span>3</span>
                <i class="bi bi-chevron-right"></i>
            </div>
            {AddSkill == true ? <SkillAddForm /> : ''}
            {skillEdit == true ? <SkillEdit /> : ''}
        </section>
    )
}
