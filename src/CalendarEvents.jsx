import React, { useState } from 'react';
import Calendar from './Calendar';
import EventDetails from './EventDetails';
import './App.css';

const fixedEvents = [
  {
    id: 1,
    date: '2024-05-01',
    name: 'Event 1',
    description: 'Description for Event 1',
    imageUrl: 'https://via.placeholder.com/200',
  },
  {
    id: 2,
    date: '2024-05-15',
    name: 'Event 2',
    description: 'Description for Event 2',
    imageUrl: 'https://via.placeholder.com/200',
  },
  // Add more fixed events as needed
];


const CalendarEvents = () => {
  
  
  return (
    <div className="App">
      <div className="calendar-container">
        <Calendar fixedEvents={fixedEvents} />
      </div>
    </div>
  );
};

export default CalendarEvents;
