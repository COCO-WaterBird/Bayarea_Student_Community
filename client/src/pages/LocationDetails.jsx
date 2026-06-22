import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getLocationById } from '../services/LocationAPI'
import { getEventsByLocationId } from '../services/EventsAPI'

function LocationDetail() {
  const { id } = useParams()
  const [location, setLocation] = useState(null)
  const [events, setEvents] = useState([])

  useEffect(() => {
    const loadData = async () => {
      const locationData = await getLocationById(id)
      const eventsData = await getEventsByLocationId(id)

      setLocation(locationData)
      setEvents(eventsData)
    }

    loadData()
  }, [id])

  if (!location) {
    return <p className="no-events">Loading...</p>
  }

  return (
    <div className="location-details-page">
      <Link to="/" className="back-link-dark">← Back to Locations</Link>

      <div className="location-info">
        <h1>{location.name}</h1>
        <p>{location.description}</p>
      </div>

      <div className="events-section">
        <h2>Events at this Location</h2>

        {events.length === 0 ? (
          <p className="no-events">No events found for this location.</p>
        ) : (
          <div>
            {events.map((event) => (
              <div key={event.id} className="event-card-detail">
                <span className="event-date">
                  {new Date(event.event_date).toLocaleDateString()}
                </span>
                <h3>{event.title}</h3>
                <p>{event.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default LocationDetail