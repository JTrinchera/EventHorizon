// Calendar.js
import React, { useState } from 'react';
import CalendarComponent from 'react-calendar';
import EventDetails from './EventDetails';
import './App.css';

const fixedEvents = [
  {
    id: 1,
    date: '2024-05-01',
    name: 'BINIverse',
    description: "Experience the vibrant energy and infectious rhythms of BINI, the sensational Pinoy pop girl group, live in concert! With their dynamic performances and powerful vocals, BINI will have you dancing and singing along to their chart-topping hits. Join us for a night of unforgettable music and entertainment as BINI lights up the stage with their electrifying presence and undeniable talent. Don't miss out on this exciting concert experience with BINI!",
    imageUrl: '/calendarpic/BINI2.png',
  },
  {
    id: 2,
    date: '2024-05-05',
    name: 'Earl Tour',
    description: "Get ready for an intimate and soulful evening with Earl Generao, as he serenades you with his heartfelt music and captivating lyrics. Known for his smooth vocals and acoustic guitar skills, Earl will take you on a journey through his soulful melodies and heartfelt ballads. Join us for a night of music that will touch your heart and leave you wanting more. Don't miss this chance to experience the raw talent and genuine artistry of Earl Generao live in concert.",
    imageUrl: '/calendarpic/EARL.png',
  },
  {
    id: 3,
    date: '2024-05-15',
    name: 'BITA Goes Around!',
    description: "Get ready to rock out with Bita and the Botflies in an electrifying concert experience! Known for their edgy sound and dynamic stage presence, Bita and the Botflies will have you on your feet from start to finish. With their unique blend of rock, punk, and indie influences, this band delivers a high-energy performance that will leave you wanting more. Join us for a night of music that pushes boundaries and breaks molds, featuring the one and only Bita and the Botflies!",
    imageUrl: '/calendarpic/BITA.png',
  },
  {
    id: 4,
    date: '2024-05-16',
    name: 'SYD TourNight',
    description: "Experience the soulful sounds and heartfelt lyrics of Syd Hartha in an intimate concert setting. With her acoustic guitar in hand, Syd will enchant you with her soothing melodies and poignant storytelling. Join us for an evening of music that speaks to the soul, as Syd Hartha shares her personal journey through song. Don't miss this chance to witness the raw talent and emotional depth of Syd Hartha live in concert.",
    imageUrl: '/calendarpic/SYD.png',
  },
  {
    id: 5,
    date: '2024-05-27',
    name: 'OrbitAroundPH!',
    description: "Get ready for a night of indie pop perfection with The Vowels They Orbit! Known for their catchy tunes and infectious energy, The Vowels They Orbit will have you dancing and singing along all night long. Join us for an evening of music that blends nostalgic melodies with modern sensibilities, creating a sound that is uniquely their own. Don't miss this chance to experience the magic of The Vowels They Orbit live in concert!",
    imageUrl: '/calendarpic/VOW.png',
  },
  {
    id: 6,
    date: '2024-06-02',
    name: 'JK Buwan Tour',
    description: "Prepare for an electrifying concert experience with Juan Karlos! Known for his powerful vocals and charismatic stage presence, Juan Karlos will mesmerize you with his soulful performances and heartfelt lyrics. Join us for a night of music that will tug at your heartstrings and leave you wanting more. Don't miss this opportunity to witness the raw talent and magnetic charm of Juan Karlos live in concert!",
    imageUrl: '/calendarpic/JK.png',
  },
  {
    id: 7,
    date: '2024-06-05',
    name: 'Habang Umuulan (ALBUM Tour)',
    description: "Get ready to immerse yourself in the unique sound of CHNDTR in an unforgettable concert experience! With their blend of electronic beats, dreamy melodies, and ethereal vocals, CHNDTR will take you on a musical journey like no other. Join us for a night of electronic bliss, as CHNDTR creates an atmosphere that is both mesmerizing and exhilarating. Don't miss this chance to experience the magic of CHNDTR live in concert!",
    imageUrl: '/calendarpic/CHNDTR.png',
  },
  {
    id: 8,
    date: '2024-06-13',
    name: 'The Fallen Tour',
    description: "Embark on a musical odyssey with Lola Amour on 'The Fallen Tour'! Join us for a night of soulful tunes and infectious rhythms as Lola Amour serenades you with their signature blend of indie pop and jazz. Let their heartfelt lyrics and captivating melodies sweep you off your feet as they take you on a journey through love, loss, and everything in between. Don't miss this chance to experience the magic of Lola Amour live in concert on 'The Fallen Tour'!",
    imageUrl: '/calendarpic/LOLA.png',
  },
  {
    id: 9,
    date: '2024-06-21',
    name: 'To The Sanctuary',
    description: "Experience a night of musical poetry with Silent Sanctuary! Known for their heartfelt lyrics and melodic sound, Silent Sanctuary will serenade you with their soulful songs and captivating performances. Join us for an evening filled with emotion and passion as Silent Sanctuary takes you on a musical journey through their greatest hits. Don't miss this chance to witness the magic of Silent Sanctuary live in concert!",
    imageUrl: '/calendarpic/SILENT.png',
  },
  {
    id: 10,
    date: '2024-06-25',
    name: 'Bawat Piyesa Tour',
    description: "Join us on a soul-stirring musical adventure with Munimuni on the 'Bawat Piyesa Tour'! Experience the raw emotion and poetic storytelling of Munimuni's songs as they take you on a journey through life, love, and everything in between. Let their haunting melodies and heartfelt lyrics captivate your senses and leave you wanting more. Don't miss this chance to be a part of the 'Bawat Piyesa Tour' and witness Munimuni's unique blend of folk and indie music live in concert!",
    imageUrl: '/calendarpic/MUNIMUNI.png',
  },
  {
    id: 11,
    date: '2024-07-04',
    name: 'Revival Tour',
    description: "Get ready to rock out with Mayonnaise in an explosive concert experience! Known for their high-energy performances and chart-topping hits, Mayonnaise will have you singing along to their anthemic songs all night long. Join us for a night of music that will make you feel alive, as Mayonnaise delivers a performance that is as electrifying as it is unforgettable. Don't miss this chance to experience the rock sensation of Mayonnaise live in concert!",
    imageUrl: '/calendarpic/MAYO.png',
  },
  {
    id: 12,
    date: '2024-07-09',
    name: 'Shirebound In Araneta',
    description: "Immerse yourself in the enchanting world of Shirebound & Busking in a mesmerizing concert experience! Known for their whimsical storytelling and haunting melodies, Shirebound & Busking will take you on a journey through mythical realms and fantastical tales. Join us for a night of music that transcends reality, as Shirebound & Busking cast their spell with their unique blend of indie folk and fantasy-inspired lyrics. Don't miss this chance to be enchanted by Shirebound & Busking live in concert!",
    imageUrl: '/calendarpic/SHIRE.png',
  },
  {
    id: 13,
    date: '2024-07-14',
    name: 'Sleep Alley Anniv Concert',
    description: "Get ready to dive into the dreamy sounds of Sleep Alley in an intimate concert setting! Known for their atmospheric melodies and introspective lyrics, Sleep Alley will take you on a musical journey through the depths of emotion and imagination. Join us for a night of music that will soothe your soul and ignite your imagination, as Sleep Alley creates a mesmerizing experience that is both captivating and unforgettable. Don't miss this chance to experience the magic of Sleep Alley live in concert!",
    imageUrl: '/calendarpic/SLEEP.png',
  },
  {
    id: 14,
    date: '2024-07-19',
    name: 'Tadhana Tour',
    description: "Experience the enchanting melodies and soulful rhythms of Up Dharma Down in a captivating concert! Known for their ethereal soundscapes and introspective lyrics, Up Dharma Down will take you on a musical journey that transcends time and space. Join us for a night of music that will touch your heart and stir your soul, as Up Dharma Down delivers a performance that is both mesmerizing and unforgettable. Don't miss this chance to experience the magic of Up Dharma Down live in concert!",
    imageUrl: '/calendarpic/UDD.png',
  },
  {
    id: 15,
    date: '2024-08-01',
    name: 'Spongecola in Araneta!',
    description: "Get ready to rock with Sponge Cola in an electrifying concert experience! Known for their energetic performances and catchy tunes, Sponge Cola will have you singing and dancing along all night long. Join us for a night of music that will lift your spirits and leave you wanting more, as Sponge Cola delivers a show that is as dynamic as it is entertaining. Don't miss this chance to experience the rock sensation of Sponge Cola live in concert!",
    imageUrl: '/calendarpic/SPONGE.png',
  },
];

const imageDates = [
  { date: '2024-05-01', imageUrl: '/calendarpic/BINI2.png' },
  { date: '2024-05-15', imageUrl: '/calendarpic/BITA.png' },
  { date: '2024-05-16', imageUrl: '/calendarpic/SYD.png' },
  { date: '2024-05-05', imageUrl: '/calendarpic/EARL.png' },
  { date: '2024-05-27', imageUrl: '/calendarpic/VOW.png' },
  { date: '2024-06-02', imageUrl: '/calendarpic/JK.png' },
  { date: '2024-06-05', imageUrl: '/calendarpic/CHNDTR.png' },
  { date: '2024-06-13', imageUrl: '/calendarpic/LOLA.png' },
  { date: '2024-06-21', imageUrl: '/calendarpic/SILENT.png' },
  { date: '2024-06-25', imageUrl: '/calendarpic/MUNIMUNI.png' },
  { date: '2024-07-04', imageUrl: '/calendarpic/MAYO.png' },
  { date: '2024-07-09', imageUrl: '/calendarpic/SHIRE.png' },
  { date: '2024-07-14', imageUrl: '/calendarpic/SLEEP.png' },
  { date: '2024-07-19', imageUrl: '/calendarpic/UDD.png' },
  { date: '2024-08-01', imageUrl: '/calendarpic/SPONGE.png' },
];

const CustomTile = ({ value }) => {
  const dateStr = `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}`;
  const matchingDate = imageDates.find(date => date.date === dateStr);
  return (
    <div style={{ width: '100%', height: '100%' }}>
      {matchingDate && (
        <>
          <img
            src={matchingDate.imageUrl}
            alt="Event"
            className='tile-image'
          />
        </>
      )}
    </div>
  );
};




// Define defaultEvent here
const defaultEvent = {
  id: 0,
  date: '',
  name: 'No Event Selected',
  description: 'Select a date to see event details',
  imageUrl: '',
};

const Calendar = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [date, setDate] = useState(new Date());
  // Function to handle click on a calendar tile
  const handleTileClick = (value) => {
    const clickedMonth = String(value.getMonth() + 1).padStart(2, '0'); // Get month with leading zero if needed
    const clickedDay = String(value.getDate()).padStart(2, '0'); // Get day with leading zero if needed
    const clickedDate = `${clickedMonth}-${clickedDay}`;
    const eventForDate = fixedEvents.find(event => event.date.slice(5) === clickedDate);
    setSelectedEvent(eventForDate || defaultEvent);
  };

  const handleReactionsChange = (reactions) => {
    setSelectedEvent((prevEvent) => ({
      ...prevEvent,
      reactions,
    }));
  };


  const currentYear = new Date().getFullYear();

  return (
    <div className="calendar-container">
      <div className="calendar">
        <h1 className="calendar-heading">{currentYear} Events from Araneta Coliseum</h1>
        <CalendarComponent
          onChange={setDate}
          value={date}
          tileContent={({ date, view }) => view === 'month' && <CustomTile value={date} />}
          onClickDay={handleTileClick} // Call handleTileClick when a day is clicked
          minDate={new Date(`${currentYear}-01-01`)} // Set the minimum date to January 1st of the current year
          maxDate={new Date(`${currentYear}-12-31`)} // Set the maximum date to December 31st of the current year
        />
      </div>
      <div className="event-details">
        {selectedEvent && <EventDetails event={selectedEvent} onDateChange={handleReactionsChange} />}
      </div>
    </div>
    
  );
};

export default Calendar;
