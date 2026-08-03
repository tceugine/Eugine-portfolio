import React from 'react';
import './About.css'; // Assuming you might want to add some styles for this component

const About: React.FC = () => {
    return (
        <div className="about-container">
            <img src="/images/whatsapp logo.jpeg" alt="My Image" className="about-image" />
            <div className="about-content">
                <h2>About Me</h2>
                <p>
                    [Your brief introduction goes here. You can include your background, skills, and interests.]
                </p>
                <a href="/cv.pdf" target="_blank" rel="noopener noreferrer">Download My CV</a>
            </div>
        </div>
    );
};

export default About;