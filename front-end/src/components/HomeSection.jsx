import { useEffect } from 'react'
import './HomeSection.css'
import CV from '../../public/muhammed shibil k  (new).pdf'
export function Home({ setAdminId }) {

    useEffect(() => {
        setAdminId(localStorage.getItem('adminId'))
    }, []);


    return (
       
            <section className="home-section" id="home-section">
                <div class="hero-section">
                    <div class="hero-content">
                        <h1>
                            <strong>MUHAMMED SHIBIL K</strong><span class="star-icon">✺</span><br />
                            <span class="highlight-text">MERN Stack Developer |</span><br />
                        </h1>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
                            et dolore magna aliqua. Ut enim ad minim veniam.
                        </p>
                        <div class="cta-buttons">
                            <button class="btn read-more-btn" >Hire Me</button>
                            <a href={CV} download><button class="btn play-now-btn">Download CV</button></a>
                        </div>
                        <div class="carousel-nav">
                        </div>
                    </div>

                   
                    <div class="hero-visual">
                        <div class="background-overlay"></div> 
                       
                            <div class="orbit-line"></div>
                    </div>
                </div>
            </section>

 

    )
}