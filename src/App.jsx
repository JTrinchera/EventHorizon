import React, { useState, useEffect } from 'react';
import './App.css'; // Import CSS file for styling
import Band from './Band';
import About from './About';
import Contact from './Contact';
import BiCalendar from './BiCalendar';
import Carousel from './Carousel';
import EventManagement from './EventManagement';
import Calendar from './Calendar';
import Statistics from './Statistics';
import Venue from './Venue';
import slide1 from './assets/Slides/Slide1_bini.jpg';
import slide2 from './assets/Slides/Slide2_sb.jpg';
import slide3 from './assets/Slides/Slide3_da.jpg';
import CalendarEvents from './CalendarEvents';
import bgback from './assets/Bgback.png'; 
import triangol from './assets/triangol.png'; 
import logo from './assets/Logo.png'; 
import skwer from './assets/SKWER.png';
import { FaHome, FaCalendar, FaMusic, FaMapMarkerAlt, FaInfoCircle, FaEnvelope, FaBars, FaLine, FaChartBar } from 'react-icons/fa';

const App = () => {
  const [scrollY, setScrollY] = useState(0);
  const [showLogo, setShowLogo] = useState(false);
  const [expanded, setExpanded] = useState(false); 

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);

    setShowLogo(true); 

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleExpand = () => {
    setExpanded(!expanded);
  };


  const slides = [
    {
      image: slide1,
      title: 'BINI`s first solo concert "BINIverse" gets sold out in less than two hours',
      description: 'BINI continues to make waves with as their first solo concert “BINIverse” happening this June 28 at the New Frontier Theater is officially sold out less than two hours after tickets were released.',
      link: 'https://www.abs-cbn.com/newsroom/news-releases/2024/4/4/bini-biniverse-concert-sold-out?lang=en',
    },
    {
      image: slide2,
      title: 'SB19 CELEBRATES THEIR THIRD-YEAR ANNIVERSARY WITH “SB19 2021: OUR ZONE THIRD ANNIVERSARY CONCERT” LIVE FROM ARANETA COLISEUM',
      description: '[Manila, November 20, 2021] After the highly successful “Back in the Zone” Concert last August, SB19 will grace the stage once again with “SB19 2021: Our Third Anniversary Concert”. This special concert will be a 2-day celebration, on November 27 and 28, and will be streamed live from The Big Dome. ',
      link: 'https://philippinekpopconvention.com/press-release-sb19-celebrates-their-third-year-anniversary-with-sb19-2021-our-zone-third-anniversary-concert/',
    },
    {
      image: slide3,
      title: 'December Avenue at Hungry District!',
      description: 'Catch December Avenue on Hungry District as they prepare for their concert on May 30, 2024.',
      link: 'https://soulfiestablog.wordpress.com/2017/11/28/december-avenue-at-hungry-district/',
    },
  ];

  return (
    <div className="app-container">
      <nav className="navbar">
        <button className="nav-toggle" onClick={handleToggleExpand}>
          <FaBars />
        </button>
        <ul className={`navbar-menu ${expanded ? 'expanded' : ''}`}>
          <li>
            <button className="nav-button" onClick={() => scrollToSection('home')}>
              <FaHome />
              <span className="nav-text">Home</span>
            </button>
          </li>
          <li>
            <button className="nav-button" onClick={() => scrollToSection('bCalendar')}>
              <FaCalendar />
              <span className="nav-text">Calendar</span>
            </button>
          </li>
          <li>
            <button className="nav-button" onClick={() => scrollToSection('band')}>
              <FaMusic />
              <span className="nav-text">Bands</span>
            </button>
          </li>
          <li>
            <button className="nav-button" onClick={() => scrollToSection('venue')}>
              <FaMapMarkerAlt />
              <span className="nav-text">Venues</span>
            </button>
          </li>
          <li>
            <button className="nav-button" onClick={() => scrollToSection('about')}>
              <FaInfoCircle />
              <span className="nav-text">About Us</span>
            </button>
          </li>
          <li>
            <button className="nav-button" onClick={() => scrollToSection('contact')}>
              <FaEnvelope />
              <span className="nav-text">Contact Us</span>
            </button>
          </li>
        </ul>
      </nav>

      <div className="parallax-container" style={{ height: '100vh' }}>
        <img src={bgback} alt="Background" className="background" style={{ transform: `translateY(${scrollY * -0.3}px)`, height: '250vh' }} />
        {showLogo && (
          <img src={logo} alt="Logo" className={`logo ${showLogo ? 'show' : ''}`} />
        )}
        <img src={skwer} alt="Skwer" className="skwer" style={{ transform: `translateY(${scrollY * -0.5}px)`, position: 'fixed', top: 1800, right: 760 }} />
        <img src={skwer} alt="Skwer" className="skwer" style={{ transform: `translateY(${scrollY * -0.8}px)`, position: 'fixed', top: 2000, right: 760 }} />
        <img src={skwer} alt="Skwer" className="skwer" style={{ transform: `translateY(${scrollY * -0.8}px)`, position: 'fixed', top: 2000, right: 0 }} />
        <img src={skwer} alt="Skwer" className="skwer" style={{ transform: `translateY(${scrollY * -0.8}px)`, position: 'fixed', top: 3000, right: 0 }} />
        <img src={triangol} alt="Triangle" className="triangle" style={{ transform: `translateY(${scrollY * 0.5}px)`, position: 'fixed', top: -180, right: 0 }} />
      </div>
        
      <div className="section" id="home">
        <Carousel slides={slides} />
      </div>
      
      <div className="section" id="bCalendar">
        <CalendarEvents />
      </div>
      <div className="section" id="band">
        <Band />
      </div>
      <div className="section" id="venue">
        <Venue />
      </div>
      <div className="section" id="about">
        <About />
      </div>
      <div className="section" id="contact">
        <Contact />
        <br/>
        <Statistics />
      </div>
    </div>
  );
};

export default App;