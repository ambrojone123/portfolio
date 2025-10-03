import { useState } from 'react';
import './ContactSection.css';

export function Contact({ adminId }) {
    const [ImageEditIcon, setImageEditIcon] = useState(false)
    return (
        <section className="contact-section" id="contact-section">
            <h1>
                contact <span>Me !</span>
            </h1>

            <div className="container">
                {/* LEFT PANEL */}
                <div className="left-panel">
                    
                    <div className="yourImage" >
                        <img class="profile-image" src="/WhatsApp_Image_2025-07-12_at_4.22.14_PM-removebg-preview.png" alt="Professional User Experience Designer" />
                    </div>

                    <div className="contact-info">
                        <div class="contact-box">
                            <div class="icon-box">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path d="M192 0C86 0 0 86 0 192c0 77.6 27.8 99.7 172.8 310.7a24 24 0 0 0 38.4 0C356.2 291.7 384 269.6 384 192 384 86 298 0 192 0zm0 272a80 80 0 1 1 0-160 80 80 0 0 1 0 160z" /></svg>
                            </div>
                            <div class="contact-info">
                                <label>Address:</label>
                                <span>New Mexico, 31134</span>
                            </div>
                        </div>


                        <div class="contact-box">
                            <div class="icon-box">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M502.3 190.8L327.4 338.7c-18.3 15.7-45.5 15.7-63.9 0L9.7 190.8C3.4 185.6 0 178.3 0 170.6V80c0-26.5 21.5-48 48-48h416c26.5 0 48 21.5 48 48v90.6c0 7.7-3.4 15-9.7 20.2z" /></svg>
                            </div>
                            <div class="contact-info">
                                <label>My Email:</label>
                                <span>mymail@mail.com</span>
                            </div>
                        </div>


                        <div class="contact-box">
                            <div class="icon-box">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M511.7 387.1l-23.8-99.6c-4.3-18.1-21.5-29.5-39.7-25.4l-88 20c-16.7 3.8-27.3 19.7-24.4 36.5l11.3 66.1c-50.3-21.5-99.3-70.6-120.8-120.8l66.1 11.3c16.8 2.9 32.7-7.7 36.5-24.4l20-88c4.1-18.2-7.3-35.4-25.4-39.7L124.9 .3C106.2-4.3 86.2 6.2 79.5 24.3L38.8 130.4c-7.4 19.2 2.4 40.5 20.9 47.3C183.4 247.3 264.7 328.6 334.2 452.3c6.8 18.5 28.1 28.3 47.3 20.9l106.1-40.7c18.1-6.7 28.6-26.7 24.1-45.4z" /></svg>
                            </div>
                            <div class="contact-info">
                                <label>Call Me Now:</label>
                                <span>00-123 00000</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT PANEL */}
                <div className="right-panel">
                    <h2>Let’s Discuss Your Project</h2>
                    <p className="description">
                        Always available for freelancing if the right project comes along, <br />
                        feel free to contact me.
                    </p>
                    <form id="contactForm">
                        <div className="form-row">
                            <input type="text" placeholder="Name *" required />
                            <input type="email" placeholder="Email *" required />
                        </div>
                        <input type="text" placeholder="Subject *" required />
                        <textarea placeholder="Your message *" required></textarea>
                        <button type="submit">SEND MESSAGE</button>
                    </form>
                </div>
            </div>
        </section>
    );
}