import React, { useState, useEffect } from 'react';
import MOA from "/venues/MOA.jpg";
import Araneta from "/venues/Araneta.jpg";
import PA from "/venues/PA.jpg";
import "./Venue.css"; 

const venues = [
  {
    name: "Mall of Asia Arena",
    image: MOA,
    description: "At the Mall of Asia (MOA), concert-goers are treated to an unforgettable entertainment experience within the sprawling MOA Arena, a venue that stands as a beacon of cultural excitement and musical delight. With its state-of-the-art facilities and seating capacity for over 20,000 attendees, the arena not only hosts but elevates live performances to a realm of immersive artistry.",
    location: "Pasay, Metro Manila"
  },
  {
    name: "Smart Araneta Coliseum",
    image: Araneta,
    description: "Nestled within the bustling heart of Quezon City, the Smart Araneta Coliseum invites spectators to an unparalleled entertainment extravaganza under its iconic dome. With a seating capacity exceeding 16,500, this legendary venue serves as a beacon of cultural significance and musical excellence. Renowned for its state-of-the-art facilities and top-notch sound systems, the coliseum transforms every event into an unforgettable experience. ",
    location: "Quezon, Metro Manila"
  },
  {
    name: "Philippine Arena",
    image: PA,
    description: "Situated in Bocaue, Bulacan, the Philippine Arena stands as a monumental symbol of cultural pride and entertainment grandeur. With a staggering seating capacity of over 50,000, it reigns as one of the largest indoor arenas globally. Boasting state-of-the-art amenities and cutting-edge technology, the Philippine Arena offers an immersive experience like no other. Its majestic architecture and top-tier facilities provide the perfect backdrop for a diverse range of events, from exhilarating concerts to captivating sporting competitions.",
    location: "Bocaue, Bulacan"
  },
];

const VenueCard = ({ venue }) => {
  return (
    <div className="venue-card">
      <div className="venue-details">
        <h3>{venue.name}</h3>
        <p>{venue.description}</p>
      </div>
      <div className="venue-image">
        <img src={venue.image} alt={`Image for ${venue.name}`} />
        <p>Location: {venue.location}</p>
      </div>
    </div>
  );
};

const Venue = () => {
  const [currentVenueIndex, setCurrentVenueIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentVenueIndex((prevIndex) => (prevIndex === venues.length - 1 ? 0 : prevIndex + 1));
    }, 5000);

    return () => clearTimeout(timer);
  }, [currentVenueIndex]); 

  const nextVenue = () => {
    setCurrentVenueIndex((prevIndex) => (prevIndex === venues.length - 1 ? 0 : prevIndex + 1));
  };

  const prevVenue = () => {
    setCurrentVenueIndex((prevIndex) => (prevIndex === 0 ? venues.length - 1 : prevIndex - 1));
  };

  return (
    <div className="venue-container">
      <div className="carousel-btn prev" onClick={prevVenue}>
        {/* Left arrow SVG icon */}
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="24" height="24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
        </svg>
      </div>
      <VenueCard venue={venues[currentVenueIndex]} />
      <div className="carousel-btn next" onClick={nextVenue}>
        {/* Right arrow SVG icon */}
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="24" height="24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
        </svg>
      </div>
    </div>
  );
};

export default Venue;