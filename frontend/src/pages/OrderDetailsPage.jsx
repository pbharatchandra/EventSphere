
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/api";
import "./OrderDetailsPage.css";

function currency(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
    }).format(Number(value || 0));
}

function formatDate(value) {
    if (!value) return "Date unavailable";

    return new Date(value).toLocaleString("en-IN", {
        dateStyle: "long",
        timeStyle: "short",
    });
}

function OrderDetailsPage() {
    const { id } = useParams();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function fetchOrder() {
            try {
                const response = await api.get(`/orders/${id}/`);

                if (active) setOrder(response.data);
            } catch (err) {
                if (active) {
                    setError(
                        err.response?.data?.detail ||
                        "Unable to load this booking. Check that it belongs to your account."
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        }

        fetchOrder();

        return () => {
            active = false;
        };
    }, [id]);

    if (loading) {
        return <div className="order-details-state">Loading booking...</div>;
    }

    if (error || !order) {
        return (
            <div className="order-details-state order-details-error">
                {error || "Booking not found."}
                <p><Link to="/orders">Back to My Orders</Link></p>
            </div>
        );
    }

    const confirmed = order.status === "CONFIRMED";

    return (
        <main className="order-details-page">
            <div className="order-details-navigation">
                <Link to="/orders">← Back to My Orders</Link>
            </div>

            <header className="order-details-heading">
                <span className="order-details-eyebrow">BOOKING DETAILS</span>
                <h1>Booking #{order.id}</h1>
                <span className={`details-status details-${String(order.status).toLowerCase()}`}>
                    {order.status}
                </span>
                <p>Placed on {formatDate(order.created_at)}</p>
            </header>

            <section className="booking-summary">
                <h2>Booking Summary</h2>

                <div className="booking-summary-row">
                    <span>Booking reference</span>
                    <strong>ES-{String(order.id).padStart(6, "0")}</strong>
                </div>

                <div className="booking-summary-row">
                    <span>Payment method</span>
                    <strong>{order.payment_method || "Not specified"}</strong>
                </div>

                <div className="booking-summary-row">
                    <span>Ticket format</span>
                    <strong>{order.ticket_format || "E-ticket"}</strong>
                </div>

                <div className="booking-summary-row booking-grand-total">
                    <span>Total amount</span>
                    <strong>{currency(order.total_amount)}</strong>
                </div>
            </section>

            <section className="booking-events">
                <h2>Events in this booking</h2>

                {(order.items || []).map((item) => (
                    <article className="booking-event-card" key={item.id}>
                        <div className="booking-event-info">
                            <span className="booking-event-label">EVENT</span>
                            <h3>{item.event_title || `Event #${item.event}`}</h3>
                            <p>{item.event_venue || "Venue unavailable"}</p>
                            <p>Quantity: {item.quantity}</p>
                            <p>Price per ticket: {currency(item.unit_price)}</p>
                            <strong>{currency(item.subtotal)}</strong>
                        </div>

                        {confirmed ? (
                            <div className="ticket-issued">
                                <span>Ticket eligible</span>
                                <strong>#{item.id}</strong>
                            </div>
                        ) : (
                            <div className="ticket-pending">
                                {order.status === "CANCELLED"
                                    ? "Booking cancelled"
                                    : "Awaiting confirmation"}
                            </div>
                        )}
                    </article>
                ))}
            </section>

            {confirmed ? (
                <section className="ticket-notice">
                    <h2>Your booking is confirmed</h2>
                    <p>
                        Your booking has been confirmed. This page currently serves as
                        your booking record; individual scannable e-tickets and QR codes
                        will be added in the ticket-generation stage.
                    </p>
                    <button onClick={() => window.print()}>
                        Print Booking Details
                    </button>
                </section>
            ) : (
                <section className="ticket-notice ticket-notice-pending">
                    <h2>
                        {order.status === "CANCELLED"
                            ? "This booking is cancelled"
                            : "Your booking is awaiting confirmation"}
                    </h2>
                    <p>
                        {order.status === "CANCELLED"
                            ? "Tickets are not valid for a cancelled booking."
                            : "Your order is recorded, but tickets are not issued while its status is pending."}
                    </p>
                </section>
            )}
        </main>
    );
}

export default OrderDetailsPage;
