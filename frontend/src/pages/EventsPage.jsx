
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import "./EventsPage.css";

function EventsPage() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await api.get("/events/");
                setEvents(response.data.results || []);
            } catch (err) {
                setError("Unable to load events. Please try again.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    if (loading) return <p className="message">Loading events...</p>;
    if (error) return <p className="message error">{error}</p>;

    return (
        <main className="container">
            <h1>Discover Events</h1>
            <p className="subtitle">
                Find and explore exciting events around you.
            </p>

            {events.length === 0 ? (
                <p>No events available right now.</p>
            ) : (
                <div className="event-grid">
                    {events.map((event) => (
                        <article className="event-card" key={event.id}>
                            {event.image && (
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="event-image"
                                />
                            )}

                            <div className="event-content">
                                <span className="category">{event.category}</span>
                                <h2>{event.title}</h2>
                                <p>{event.description}</p>
                                <p><strong>Venue:</strong> {event.venue}</p>
                                <p>
                                    <strong>Date:</strong>{" "}
                                    {new Date(event.event_date).toLocaleString()}
                                </p>
                                <p><strong>Price:</strong> ₹{event.ticket_price}</p>
                                <p>
                                    <strong>Available tickets:</strong>{" "}
                                    {event.available_tickets}
                                </p>

                                <Link
                                    to={`/events/${event.id}`}
                                    className="event-details-link"
                                >
                                    View Details
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </main>
    );
}

export default EventsPage;
