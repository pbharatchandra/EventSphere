
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/api";
import "./OrderConfirmationPage.css";

function OrderConfirmationPage() {
    const { id } = useParams();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        const fetchOrder = async () => {
            try {
                const response = await api.get(`/orders/${id}/`);

                if (active) {
                    setOrder(response.data);
                }
            } catch (err) {
                if (active) {
                    setError(
                        err.response?.status === 404
                            ? "We couldn't find this booking."
                            : "Unable to load your booking details."
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        fetchOrder();

        return () => {
            active = false;
        };
    }, [id]);

    if (loading) {
        return (
            <p className="confirmation-loading">
                Loading your booking confirmation...
            </p>
        );
    }

    if (error) {
        return (
            <main className="confirmation-page">
                <div className="confirmation-card">
                    <h1>Booking unavailable</h1>
                    <p>{error}</p>
                    <Link to="/orders">View My Orders</Link>
                </div>
            </main>
        );
    }

    if (!order) return null;

    const isConfirmed = order.status === "CONFIRMED";
    const isCancelled = order.status === "CANCELLED";

    return (
        <main className="confirmation-page">
            <section className="confirmation-card">
                <div className="confirmation-success-icon">
                    {isConfirmed ? "✓" : isCancelled ? "!" : "✓"}
                </div>

                <span className="confirmation-eyebrow">
                    {isConfirmed
                        ? "BOOKING CONFIRMED"
                        : isCancelled
                            ? "BOOKING CANCELLED"
                            : "BOOKING CREATED"}
                </span>

                <h1>
                    {isConfirmed
                        ? "Your booking is confirmed!"
                        : isCancelled
                            ? "Your booking was cancelled."
                            : "Your booking has been created!"}
                </h1>

                <p className="confirmation-description">
                    {isConfirmed
                        ? "Your booking has been confirmed. You can review your booking details below."
                        : isCancelled
                            ? "This booking is cancelled and cannot be used for event entry."
                            : "Your order has been successfully created in EventSphere. It is awaiting confirmation."}
                </p>

                <div className="confirmation-order-number">
                    <span>ORDER NUMBER</span>
                    <strong>#{order.id}</strong>
                </div>

                <div className="confirmation-status">
                    <span>Order status</span>
                    <strong>{order.status}</strong>
                </div>

                <div className="confirmation-items">
                    <h2>Booking details</h2>

                    {order.items?.map((item) => (
                        <div className="confirmation-item" key={item.id}>
                            <div>
                                <strong>{item.event_title}</strong>
                                <small>
                                    {item.quantity} ticket(s) × ₹{item.unit_price}
                                </small>
                            </div>

                            <strong>₹{item.subtotal}</strong>
                        </div>
                    ))}
                </div>

                <div className="confirmation-total">
                    <span>Order total</span>
                    <strong>₹{order.total_amount}</strong>
                </div>

                <div className="confirmation-payment">
                    <p>
                        <span>Payment preference</span>
                        <strong>{order.payment_method}</strong>
                    </p>

                    <p>
                        <span>Ticket format</span>
                        <strong>{order.ticket_format}</strong>
                    </p>
                </div>

                <div className="confirmation-notice">
                    {isConfirmed
                        ? "Your booking is confirmed. Individual scannable tickets will be available when ticket generation is implemented."
                        : isCancelled
                            ? "This booking is cancelled. Please contact support if you believe this is an error."
                            : "This is a demonstration booking. No actual payment has been collected. Your order is currently awaiting confirmation."}
                </div>

                <div className="confirmation-actions">
                    <Link
                        to={`/orders/${order.id}`}
                        className="confirmation-primary-button"
                    >
                        View Booking Details
                    </Link>

                    <Link
                        to="/orders"
                        className="confirmation-secondary-button"
                    >
                        View All My Orders
                    </Link>

                    <Link
                        to="/"
                        className="confirmation-secondary-button"
                    >
                        Explore More Events
                    </Link>
                </div>
            </section>
        </main>
    );
}

export default OrderConfirmationPage;
