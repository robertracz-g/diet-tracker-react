// src/pages/DashboardPage.tsx
import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

// TODO: Create a more sophisticated layout for the dashboard
const DashboardPage: React.FC = () => {
  const [date, setDate] = useState(new Date());

  const handleDateChange = (newDate: Date | Date[]) => {
    if (newDate instanceof Date) {
      setDate(newDate);
    }
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <div style={{ display: 'flex' }}>
        <div style={{ flex: 1 }}>
          <Calendar
            onChange={handleDateChange}
            value={date}
          />
        </div>
        <div style={{ flex: 1, marginLeft: '20px' }}>
          <h2>Details for {date.toDateString()}</h2>
          {/* TODO: Display food items and calorie count for the selected date */}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
