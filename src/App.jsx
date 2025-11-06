import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Clock, AlertCircle } from 'lucide-react';

// Sample events data
const EVENTS = [
  {
    id: 1,
    title: "Team Standup",
    date: "2025-11-05",
    time: "09:00",
    duration: 30,
    color: "bg-blue-500"
  },
  {
    id: 2,
    title: "Project Review",
    date: "2025-11-05",
    time: "14:00",
    duration: 60,
    color: "bg-purple-500"
  },
  {
    id: 3,
    title: "Client Meeting",
    date: "2025-11-07",
    time: "10:00",
    duration: 90,
    color: "bg-green-500"
  },
  {
    id: 4,
    title: "Design Workshop",
    date: "2025-11-07",
    time: "10:30",
    duration: 60,
    color: "bg-orange-500"
  },
  {
    id: 5,
    title: "Code Review",
    date: "2025-11-12",
    time: "15:00",
    duration: 45,
    color: "bg-red-500"
  },
  {
    id: 6,
    title: "Sprint Planning",
    date: "2025-11-15",
    time: "09:00",
    duration: 120,
    color: "bg-indigo-500"
  },
  {
    id: 7,
    title: "Lunch & Learn",
    date: "2025-11-15",
    time: "12:00",
    duration: 60,
    color: "bg-yellow-500"
  },
  {
    id: 8,
    title: "1:1 with Manager",
    date: "2025-11-20",
    time: "16:00",
    duration: 30,
    color: "bg-pink-500"
  },
  {
    id: 9,
    title: "Team Building",
    date: "2025-11-22",
    time: "14:00",
    duration: 120,
    color: "bg-teal-500"
  },
  {
    id: 10,
    title: "Product Demo",
    date: "2025-11-28",
    time: "11:00",
    duration: 45,
    color: "bg-cyan-500"
  }
];

const EventCalendar = () => {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState(null);

  const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 
                  'July', 'August', 'September', 'October', 'November', 'December'];

  // Generate calendar days
  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const days = [];

    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({
        date: daysInPrevMonth - i,
        isCurrentMonth: false,
        fullDate: new Date(year, month - 1, daysInPrevMonth - i)
      });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        date: i,
        isCurrentMonth: true,
        fullDate: new Date(year, month, i)
      });
    }

    // Next month days
    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        date: i,
        isCurrentMonth: false,
        fullDate: new Date(year, month + 1, i)
      });
    }

    return days;
  }, [currentDate]);

  // Get events for a specific date
  const getEventsForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return EVENTS.filter(event => event.date === dateStr);
  };

  // Check if date is today
  const isToday = (date) => {
    return date.toDateString() === today.toDateString();
  };

  // Detect time conflicts
  const hasTimeConflict = (events) => {
    if (events.length <= 1) return false;
    
    const sortedEvents = [...events].sort((a, b) => a.time.localeCompare(b.time));
    
    for (let i = 0; i < sortedEvents.length - 1; i++) {
      const current = sortedEvents[i];
      const next = sortedEvents[i + 1];
      
      const [curHour, curMin] = current.time.split(':').map(Number);
      const [nextHour, nextMin] = next.time.split(':').map(Number);
      
      const curEndTime = curHour * 60 + curMin + current.duration;
      const nextStartTime = nextHour * 60 + nextMin;
      
      if (curEndTime > nextStartTime) {
        return true;
      }
    }
    
    return false;
  };

  // Navigation handlers
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-xl">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-800">
                  {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h1>
                <p className="text-sm text-slate-500">Interactive Event Calendar</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={goToToday}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition-colors"
              >
                Today
              </button>
              <button
                onClick={goToPreviousMonth}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                aria-label="Previous month"
              >
                <ChevronLeft className="w-5 h-5 text-slate-600" />
              </button>
              <button
                onClick={goToNextMonth}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                aria-label="Next month"
              >
                <ChevronRight className="w-5 h-5 text-slate-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Weekday Headers */}
          <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50">
            {WEEKDAYS.map(day => (
              <div key={day} className="p-4 text-center">
                <span className="text-sm font-semibold text-slate-600">{day}</span>
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7">
            {calendarDays.map((day, idx) => {
              const dayEvents = getEventsForDate(day.fullDate);
              const hasConflict = hasTimeConflict(dayEvents);
              const isTodayDate = isToday(day.fullDate);
              
              return (
                <div
                  key={idx}
                  className={`min-h-32 border-b border-r border-slate-200 p-2 transition-all hover:bg-slate-50 cursor-pointer ${
                    !day.isCurrentMonth ? 'bg-slate-50' : ''
                  }`}
                  onClick={() => setSelectedDate(day.fullDate)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span
                      className={`text-sm font-medium inline-flex items-center justify-center w-7 h-7 rounded-full ${
                        isTodayDate
                          ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
                          : day.isCurrentMonth
                          ? 'text-slate-700'
                          : 'text-slate-400'
                      }`}
                    >
                      {day.date}
                    </span>
                    {hasConflict && (
                      <AlertCircle className="w-4 h-4 text-orange-500" title="Time conflict detected" />
                    )}
                  </div>
                  
                  <div className="space-y-1">
                    {dayEvents.slice(0, 3).map(event => (
                      <div
                        key={event.id}
                        className={`${event.color} bg-opacity-20 border-l-2 ${event.color.replace('bg-', 'border-')} px-2 py-1 rounded text-xs font-medium truncate`}
                        title={`${event.title} at ${event.time}`}
                      >
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{event.time}</span>
                        </div>
                        <div className="truncate">{event.title}</div>
                      </div>
                    ))}
                    {dayEvents.length > 3 && (
                      <div className="text-xs text-slate-500 font-medium px-2">
                        +{dayEvents.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Date Details */}
        {selectedDate && (
          <div className="mt-6 bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4">
              Events for {selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </h2>
            
            {getEventsForDate(selectedDate).length === 0 ? (
              <p className="text-slate-500">No events scheduled for this day.</p>
            ) : (
              <div className="space-y-3">
                {getEventsForDate(selectedDate)
                  .sort((a, b) => a.time.localeCompare(b.time))
                  .map(event => (
                    <div
                      key={event.id}
                      className={`${event.color} bg-opacity-10 border-l-4 ${event.color.replace('bg-', 'border-')} p-4 rounded-lg`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-slate-800">{event.title}</h3>
                          <div className="flex items-center gap-4 mt-2 text-sm text-slate-600">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span>{event.time}</span>
                            </div>
                            <span>{event.duration} minutes</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                {hasTimeConflict(getEventsForDate(selectedDate)) && (
                  <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-lg">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-orange-800">Time Conflict Detected</h4>
                        <p className="text-sm text-orange-700 mt-1">
                          Some events on this day have overlapping times. Please review the schedule.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventCalendar;