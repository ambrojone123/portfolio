import './AboutSection.css'

export function About() {


    return (
        <div class="about-section" id="about-section">
            <h1 className='about-head'>About <span>Me</span></h1>

            <div class="portfolio-section">

                <div class="image-container">
                    <div class="profile-image-wrapper">
                        <img class="profile-image" src="/WhatsApp_Image_2025-07-12_at_4.22.14_PM-removebg-preview.png" alt="Professional User Experience Designer" />
                       
                    </div>
                     <div class="social-icons">
                            <a href="#" class="social-icon">f</a>
                            <a href="#" class="social-icon">t</a>
                            <a href="#" class="social-icon">o</a>
                            <a href="#" class="social-icon">i</a>
                        </div>


                </div>

                <div class="content-container">
                    <h1 class="title">I am Professional User<br />Experience Designer</h1>

                    <p class="text-block">
                        I design and develop services for customers specializing creating stylish, modern websites, web services and
                        I design and develop services for customers specializing creating stylish, modern websites, web services.
                        online stores. My passion is to design digital user experiences.
                    </p>

                    

                    <div class="cta-buttons">
                        <button class="btn-primary">My Projects</button>
                        <button class="btn-secondary">Download CV</button>
                    </div>
                </div>

            </div>


        </div>
    )
}