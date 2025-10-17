import React, { useState } from 'react';
import { motion } from 'framer-motion'; // Import motion from Framer Motion for animations
import './App.css'; // Import CSS file for styling
import squareImage from './assets/EventLogoAbout.png'; // Import the square image

const About = () => {
  const [showDetails, setShowDetails] = useState(false); // State to toggle details visibility

  // Function to toggle details visibility
  const toggleDetails = () => {
    setShowDetails(!showDetails);
  };

  return (
    <div className="about-container">
      <img src={squareImage} alt="Square" className="square-image" />
      <div className="text-container">
        <h1 className="about-title">About Us</h1>
        <p>Welcome to our Event Horizon! We are dedicated to promoting our local artists. Our team is comprised of passionate individuals who strive to keep you updated.</p>
        <button onClick={toggleDetails}>
          {showDetails ? 'Show Less' : 'Show More'}
        </button>
        {/* Conditionally render details based on visibility */}
        {showDetails && (
          <motion.div
            initial={{ opacity: 0, y: -20 }} // Initial animation properties
            animate={{ opacity: 1, y: 0 }} // Animation properties on show
            exit={{ opacity: 0, y: -20 }} // Animation properties on hide
            transition={{ duration: 0.5 }} // Transition duration
            style={{ marginTop: '20px' }} // Style for spacing
          >
            <p>At Event Horizon, we believe in our team in providing the best experience for our users. With a focus on accuracy and reliability.</p>
            <p>Feel free to explore our website to learn more about what we do and how you can get involved. If you have any questions or inquiries, don't hesitate to go to our contact us page.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default About;
