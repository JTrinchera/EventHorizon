import React, { useState, useEffect } from 'react';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';
import Statistics from './Statistics'; // Import the Statistics component

const Contact = () => {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [textareaValue, setTextareaValue] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [messageError, setMessageError] = useState('');
  const [ratingError, setRatingError] = useState('');

  const handleStarClick = (starValue) => {
    setRating(starValue);
    switch (starValue) {
      case 1:
        setFeedback('Poor');
        break;
      case 2:
        setFeedback('Fair');
        break;
      case 3:
        setFeedback('Average');
        break;
      case 4:
        setFeedback('Good');
        break;
      case 5:
        setFeedback('Excellent');
        break;
      default:
        setFeedback('');
    }
  };

  const handleTextareaChange = (e) => {
    setTextareaValue(e.target.value);
  };

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const validateEmail = (email) => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSubmit = () => {

  
  

    let isValid = true;

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address.');
      isValid = false;
    } else {
      setEmailError('');
   
    }

    if (textareaValue.trim() === '') {
      setMessageError('Please enter your message.');
      isValid = false;
    } else {
      setMessageError('');
  
    }

    if (rating === 0) {
      setRatingError('Please select a rating.');
      isValid = false;
    } else {
      setRatingError('');
  
    }

    if (isValid) {
         
    alert("Thank you for your feedback!");
      const formData = {
        name: name,
        email: email,
        rating: rating,
        feedback: feedback
      };

      const existingData = JSON.parse(localStorage.getItem('contactFormData')) || [];
      existingData.push(formData);
      localStorage.setItem('contactFormData', JSON.stringify(existingData));

      setRating(0);
      setFeedback('Please leave a Rating');
      setTextareaValue('');
      setName('');
      setEmail('');

      setFormSubmitted(true);

      window.location.reload();
    }
  };

  const getFeedbackColor = (rating) => {
    switch (rating) {
      case 1:
        return 'poor';
      case 2:
        return 'fair';
      case 3:
        return 'average';
      case 4:
        return 'good';
      case 5:
        return 'excellent';
      default:
        return '';
    }
  };

  useEffect(() => {
    if (formSubmitted) {
      setFormSubmitted(false);
    }
  }, [formSubmitted]);

  return (
    <>
      <div className="contact-container">
        <div className="left-container">
          <div className="title">
            <h1>Contact Us</h1>
            <div className="social-icons">
              <a href="#" className="social-icon"><FaFacebook /></a>
              <a href="#" className="social-icon"><FaTwitter /></a>
              <a href="#" className="social-icon"><FaInstagram /></a>
            </div>
          </div>
        </div>
        <div className="right-container">
          <div className="right-top">
            <div className="input-group">
              <label htmlFor="name">Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={handleNameChange}
                required
              />
            </div>
            <div className="input-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={handleEmailChange}
                required
              />
              {emailError && <div className="error">{emailError}</div>}
            </div>

            <br />
            <div className="rating-container">
              <div className="rating-text">Your Rating:</div>
              <div className={`feedback ${getFeedbackColor(rating)}`}>
                {feedback}
              </div>
            </div>
            <div className="star-rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => handleStarClick(star)}
                  className={`star ${star <= rating ? 'active' : ''}`}
                  required
                >
                  {star <= rating ? '⭐' : '☆'}
                </span>
              ))}
              {ratingError && <div className="error">{ratingError}</div>}
            </div>
          </div>
          <div className="right-bottom">
            <div className="textarea">
              <textarea
                placeholder="Your feedback or inquiries..."
                value={textareaValue}
                onChange={handleTextareaChange}
                style={{ height: '200px', resize: 'none' }}
                required
              />
              {messageError && <div className="error">{messageError}</div>}
            </div>
            <div className="submit-container">
              <button onClick={handleSubmit} className="submit-btn">Submit</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
