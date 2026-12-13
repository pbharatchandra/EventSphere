
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import "./VIPEventsPage.css";

function VIPEventsPage() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchVIPEvents = async () => {
            try {
                const response = await api.get("/events/vip/");
                setEvents(response.data.results || []);
            } catch (err) {
                if (err.response?.status === 401) {
                    setError("Please log in to access VIP events.");
                } else if (err.response?.status === 403) {
                    setError("VIP membership is required to view these events.");
                } else {
                    setError("Unable to load VIP events. Please try again.");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchVIPEvents();
    }, []);

    if (loading) {
        return <p className="vip-message">Loading VIP events...</p>;
    }

    if (error) {
        return (
            <main className="vip-page">
                <div className="vip-access-card">
                    <h1>VIP Events</h1>
                    <p>{error}</p>
                    <Link to="/login" className="vip-login-link">
                        Go to Login
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="vip-page">
            <header className="vip-header">
                <span className="vip-label">EXCLUSIVE ACCESS</span>
                <h1>VIP Events</h1>
                <p>Discover exclusive experiences reserved for our VIP members.</p>
            </header>

            {events.length === 0 ? (
                <p className="vip-message">No VIP events are currently available.</p>
            ) : (
                <div className="vip-event-grid">
                    {events.map((event) => (
                        <article className="vip-event-card" key={event.id}>
                            {event.image && (
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="vip-event-image"
                                />
                            )}

                            <div className="vip-event-content">
                                <span className="vip-card-badge">VIP EXCLUSIVE</span>
                                <h2>{event.title}</h2>
                                <p>{event.description}</p>
                                <p><strong>Venue:</strong> {event.venue}</p>
                                <p>
                                    <strong>Date:</strong>{" "}
                                    {new Date(event.event_date).toLocaleString()}
                                </p>
                                <p><strong>Price:</strong> ₹{event.ticket_price}</p>

                                <Link
                                    to={`/events/${event.id}`}
                                    className="vip-details-link"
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

export default VIPEventsPage;
