import React from 'react';
import './Contact.css'; // Assuming you have a CSS file for styling

const Contact: React.FC = () => {
    return (
        <div className="contact-container">
            <img src="images/whatsapp logo.jpeg" alt="Your Image" className="contact-image" />
            <div className="contact-info">
                <h2>Contact Me</h2>
                <p>If you would like to get in touch, please feel free to reach out via email or check out my CV below.</p>
                <a href="/cv.pdf" target="_blank" rel="noopener noreferrer">Download My CV</a>
            </div>
        </div>
    );
};

export default Contact;