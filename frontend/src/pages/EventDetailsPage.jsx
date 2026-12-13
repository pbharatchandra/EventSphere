
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/api";
import "./EventDetailsPage.css";

function EventDetailsPage() {
    const { id } = useParams();

    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchEvent = async () => {
            setLoading(true);
            setError("");

            try {
                const response = await api.get(`/events/${id}/`);
                setEvent(response.data);
            } catch (err) {
                if (err.response?.status === 401 || err.response?.status === 403) {
                    setError("This event requires VIP membership. Please check your account access.");
                } else if (err.response?.status === 404) {
                    setError("Event not found or no longer available.");
                } else {
                    setError("Unable to load event details. Please try again.");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchEvent();
    }, [id]);

    if (loading) {
        return <p className="event-details-message">Loading event details...</p>;
    }

    if (error) {
        return (
            <main className="event-details-page">
                <div className="event-details-error">
                    <h2>Unable to Open Event</h2>
                    <p>{error}</p>
                    <Link to="/">Back to Events</Link>
                </div>
            </main>
        );
    }

    if (!event) return null;

    return (
        <main className="event-details-page">
            <Link to="/" className="event-back-link">
                ← Back to Events
            </Link>

            <article className="event-details-card">
                {event.image && (
                    <img
                        src={event.image}
                        alt={event.title}
                        className="event-details-image"
                    />
                )}

                <div className="event-details-content">
                    {event.is_vip_pass && (
                        <span className="event-vip-badge">VIP EXCLUSIVE</span>
                    )}

                    <span className="event-details-category">{event.category}</span>

                    <h1>{event.title}</h1>

                    <p className="event-details-description">
                        {event.description}
                    </p>

                    <div className="event-info-grid">
                        <div>
                            <strong>Venue</strong>
                            <p>{event.venue}</p>
                        </div>

                        <div>
                            <strong>Date and Time</strong>
                            <p>{new Date(event.event_date).toLocaleString()}</p>
                        </div>

                        <div>
                            <strong>Ticket Price</strong>
                            <p>₹{event.ticket_price}</p>
                        </div>

                        <div>
                            <strong>Available Tickets</strong>
                            <p>{event.available_tickets}</p>
                        </div>

                        <div>
                            <strong>Organiser</strong>
                            <p>{event.organiser}</p>
                        </div>

                        <div>
                            <strong>Average Rating</strong>
                            <p>{event.average_rating} / 5</p>
                        </div>
                    </div>

                    {event.available_tickets === 0 && (
                        <p className="event-sold-out">Sold out</p>
                    )}
                </div>
            </article>
        </main>
    );
}

export default EventDetailsPage;
