
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/api";
import "./EventDetailsPage.css";

function EventDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    const [event, setEvent] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [adding, setAdding] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        const fetchEvent = async () => {
            setLoading(true);
            setError("");
            setSuccess("");
            setQuantity(1);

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

    const handleAddToCart = async () => {
        if (!isAuthenticated) {
            navigate("/login");
            return;
        }

        setAdding(true);
        setError("");
        setSuccess("");

        try {
            await api.post("/cart/add/", {
                event: event.id,
                quantity: quantity,
            });

            setSuccess("Tickets successfully added to your cart.");
        } catch (err) {
            const data = err.response?.data;

            const message =
                data?.quantity?.[0] ||
                data?.event?.[0] ||
                data?.detail ||
                "Unable to add tickets to cart. Please try again.";

            setError(message);
        } finally {
            setAdding(false);
        }
    };

    if (loading) {
        return <p className="event-details-message">Loading event details...</p>;
    }

    if (error && !event) {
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

                    {error && <div className="event-cart-error">{error}</div>}
                    {success && <div className="event-cart-success">{success}</div>}

                    {event.available_tickets > 0 ? (
                        <div className="event-purchase-section">
                            <label htmlFor="ticket-quantity">Ticket Quantity</label>

                            <input
                                id="ticket-quantity"
                                type="number"
                                min="1"
                                max={event.available_tickets}
                                value={quantity}
                                onChange={(e) => {
                                    const value = Number(e.target.value);
                                    if (value >= 1 && value <= event.available_tickets) {
                                        setQuantity(value);
                                    }
                                }}
                            />

                            <p className="event-purchase-total">
                                Total: ₹{(Number(event.ticket_price) * quantity).toFixed(2)}
                            </p>

                            <button
                                type="button"
                                className="event-add-cart-button"
                                onClick={handleAddToCart}
                                disabled={adding || quantity < 1}
                            >
                                {adding ? "Adding..." : "Add to Cart"}
                            </button>

                            {isAuthenticated && (
                                <Link to="/cart" className="event-view-cart-link">
                                    View Cart
                                </Link>
                            )}
                        </div>
                    ) : (
                        <p className="event-sold-out">Sold out</p>
                    )}
                </div>
            </article>
        </main>
    );
}

export default EventDetailsPage;
