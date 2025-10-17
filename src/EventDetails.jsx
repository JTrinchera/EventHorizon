import React, { useState, useEffect } from 'react';
import './App.css';

const EventDetails = ({ event, onDateChange }) => {
  const [reactions, setReactions] = useState({
    sad: 0,
    meh: 0,
    happy: 0,
  });

  useEffect(() => {
    if (event && event.id !== 0) {
      // Reset reactions only if event is set and it's not the default event
      setReactions({
        sad: Math.floor(Math.random() * 1001),
        meh: Math.floor(Math.random() * 1001),
        happy: Math.floor(Math.random() * 1001),
      });
    }
  }, [event]);

  const handleReactionClick = (reaction, event) => {
    event.preventDefault();
    setReactions((prevReactions) => ({
      ...prevReactions,
      [reaction]: prevReactions[reaction] + 1,
    }));
    // Add a class to trigger the animation
    document.getElementById(reaction).classList.add('animate');
    // Remove the class after a short delay to allow the animation to play
    setTimeout(() => {
      document.getElementById(reaction).classList.remove('animate');
    }, 300);
  };
  

  if (!event || event.id === 0) {
    return (
    <p>Sadly, there is no event for this date.😢</p>);
  }

  return (
        <div className="event-details-container">
      <div className="event-image">
        <img src={event.imageUrl} alt={event.name} className="image-fit" />
      </div>
      <h3 className="title">{event.name}</h3>
      
      <div className="event-info">
        <h5>Date: {event.date}</h5>
        <p>{event.description}</p>
      </div>
      <center>
        <h3>Reactions:</h3>
        <div className="reactions">
          <button id="sad" onClick={(event) => handleReactionClick('sad',event)}>
            😢 {reactions.sad}
          </button>
          <button id="meh" onClick={(event) => handleReactionClick('meh',event)}>
            😐 {reactions.meh}
          </button>
          <button id="happy" onClick={(event) => handleReactionClick('happy',event)}>
            😊 {reactions.happy}
          </button>
        </div>
      </center>
    </div>
  );
};

export default EventDetails;
