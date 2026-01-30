import React, { useState, useEffect } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import "./Calendar.css";

const CalendarPage = () => {
  const [date, setDate] = useState(new Date());
  const [events, setEvents] = useState({});
  const [newEvent, setNewEvent] = useState("");

  // Load events from localStorage on mount
  useEffect(() => {
    const storedEvents = localStorage.getItem("calendarEvents");
    if (storedEvents) {
      setEvents(JSON.parse(storedEvents));
    } else {
      // Default events
      setEvents({
        "2026-01-15": ["Team Meeting", "Project Deadline"],
        "2026-01-20": ["Client Call"],
        "2026-01-25": ["Submit Report"]
      });
    }
  }, []);

  // Save events to localStorage whenever events change
  useEffect(() => {
    localStorage.setItem("calendarEvents", JSON.stringify(events));
  }, [events]);

  const formatDate = (d) => d.toISOString().split('T')[0];
  const selectedDateKey = formatDate(date);
  const dayEvents = events[selectedDateKey] || [];

  const handleAddEvent = () => {
    if (newEvent.trim() === "") return;
    const updatedEvents = { ...events };
    if (!updatedEvents[selectedDateKey]) updatedEvents[selectedDateKey] = [];
    updatedEvents[selectedDateKey].push(newEvent.trim());
    setEvents(updatedEvents);
    setNewEvent("");
  };

  return (
    <div className="calendar-page">
      <h2 className="calendar-title">Calendar</h2>

      <div className="calendar-container">
        <Calendar
          onChange={setDate}
          value={date}
          tileClassName={({ date, view }) => {
            const dateKey = formatDate(date);
            if (events[dateKey]) return "has-event";
          }}
        />

        <div className="events-list">
          <h3>Events on {date.toDateString()}</h3>
          {dayEvents.length > 0 ? (
            <ul>
              {dayEvents.map((evt, idx) => (
                <li key={idx}>{evt}</li>
              ))}
            </ul>
          ) : (
            <p>No events</p>
          )}

          {/* Add Event Input */}
          <div className="add-event">
            <input
              type="text"
              placeholder="Add new event..."
              value={newEvent}
              onChange={(e) => setNewEvent(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddEvent()}
            />
            <button onClick={handleAddEvent}>Add</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
