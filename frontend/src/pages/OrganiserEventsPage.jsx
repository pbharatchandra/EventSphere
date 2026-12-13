
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import "./OrganiserEventsPage.css";

function OrganiserEventsPage() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deleting, setDeleting] = useState(null);

    const loadEvents = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const response = await api.get("/organiser/events/");
            setEvents(response.data.results || response.data);
        } catch (err) {
            setError(err.response?.data?.detail || "Unable to load your events.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadEvents();
    }, [loadEvents]);

    const deleteEvent = async (id) => {
        if (!window.confirm("Are you sure you want to delete this event?")) return;

        setDeleting(id);
        setError("");

        try {
            await api.delete(`/organiser/events/${id}/`);
            setEvents((current) => current.filter((event) => event.id !== id));
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Unable to delete this event. It may have existing bookings."
            );
        } finally {
            setDeleting(null);
        }
    };

    if (loading) return <div className="organiser-loading">Loading your events...</div>;

    return (
        <section className="organiser-events-page">
            <div className="organiser-page-heading">
                <div>
                    <span>EVENT MANAGEMENT</span>
                    <h1>My events</h1>
                    <p>Create, update and manage your event listings.</p>
                </div>
                <Link to="/organiser/events/new" className="organiser-primary-button">
                    + Create event
                </Link>
            </div>

            {error && <div className="organiser-page-error">{error}</div>}

            {events.length === 0 ? (
                <div className="organiser-events-empty">
                    <h2>No events created yet</h2>
                    <p>Your events will appear here after you publish them.</p>
                    <Link to="/organiser/events/new" className="organiser-primary-button">
                        Create your first event
                    </Link>
                </div>
            ) : (
                <div className="organiser-events-table-panel">
                    <div className="organiser-table-wrap">
                        <table className="organiser-table">
                            <thead>
                                <tr>
                                    <th>Event</th>
                                    <th>Category</th>
                                    <th>Date</th>
                                    <th>Price</th>
                                    <th>Available</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {events.map((event) => (
                                    <tr key={event.id}>
                                        <td>
                                            <strong>{event.title}</strong>
                                            <small>{event.venue}</small>
                                        </td>
                                        <td>{event.category}</td>
                                        <td>{new Date(event.event_date).toLocaleDateString("en-IN")}</td>
                                        <td>₹{event.ticket_price}</td>
                                        <td>{event.available_tickets}</td>
                                        <td>
                                            <span className={event.is_active ? "event-active" : "event-inactive"}>
                                                {event.is_active ? "Active" : "Inactive"}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="organiser-event-actions">
                                                <Link to={`/organiser/events/${event.id}/edit`}>Edit</Link>
                                                <button
                                                    onClick={() => deleteEvent(event.id)}
                                                    disabled={deleting === event.id}
                                                >
                                                    {deleting === event.id ? "Deleting..." : "Delete"}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </section>
    );
}

export default OrganiserEventsPage;
