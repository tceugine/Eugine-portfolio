import React from 'react';
import './Hero.css'; // Assuming you have a CSS file for styling

const Hero: React.FC = () => {
    return (
        <div className="hero-container">
            <img src="images/whatsapp logo.jpeg" alt="My Profile" className="hero-image" />
            <div className="hero-content">
                <h1>Welcome to My Portfolio</h1>
                <p>Here you can find my work and my CV.</p>
                <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="cv-link">View My CV</a>
            </div>
        </div>
    );
};

export default Hero;