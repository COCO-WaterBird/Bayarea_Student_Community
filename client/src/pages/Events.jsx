import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllEvents } from '../services/EventsAPI'

function Countdown({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())

  function calculateTimeLeft() {
    const difference = new Date(targetDate) - new Date()
    
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true }
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isPast: false
    }
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [targetDate])

  if (timeLeft.isPast) {
    return <span className="countdown past">Event has started!</span>
  }

  return (
    <div className="countdown">
      <span className="countdown-item">
        <span className="countdown-value">{timeLeft.days}</span>
        <span className="countdown-label">days</span>
      </span>
      <span className="countdown-item">
        <span className="countdown-value">{String(timeLeft.hours).padStart(2, '0')}</span>
        <span className="countdown-label">hrs</span>
      </span>
      <span className="countdown-item">
        <span className="countdown-value">{String(timeLeft.minutes).padStart(2, '0')}</span>
        <span className="countdown-label">min</span>
      </span>
      <span className="countdown-item">
        <span className="countdown-value">{String(timeLeft.seconds).padStart(2, '0')}</span>
        <span className="countdown-label">sec</span>
      </span>
    </div>
  )
}

function Events() {
  const [events, setEvents] = useState([])

  useEffect(() => {
    const loadEvents = async () => {
      const data = await getAllEvents()
      setEvents(data)
    }

    loadEvents()
  }, [])

  return (
    <div>
      <h1>Upcoming Events</h1>
      <div className="events-navigation">
        <Link to="/" className="back-link">← Back to Locations</Link>
      </div>

      {events.length === 0 ? (
        <p className="no-events">No upcoming events found.</p>
      ) : (
        <div className="events-list">
          {events.map((event) => (
            <div key={event.id} className="event-card full-event-card">
              <div className="event-header">
                <h2>{event.title}</h2>
                <span className="event-date">
                  {new Date(event.event_date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
              
              <p className="event-description">{event.description}</p>
              
              {event.location_name && (
                <p className="event-location">
                  <span className="location-icon">📍</span>
                  {event.location_name}
                </p>
              )}
              
              <div className="event-countdown">
                <h3>Time until event:</h3>
                <Countdown targetDate={event.event_date} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Events
