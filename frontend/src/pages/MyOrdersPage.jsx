
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import "./MyOrdersPage.css";

function formatDate(value) {
    if (!value) return "Date unavailable";

    return new Date(value).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
    });
}

function currency(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
    }).format(Number(value || 0));
}

function MyOrdersPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function fetchOrders() {
            try {
                const response = await api.get("/orders/");
                const data = response.data;

                if (active) {
                    setOrders(Array.isArray(data) ? data : data.results || []);
                }
            } catch (err) {
                if (active) {
                    setError(
                        err.response?.data?.detail ||
                        "Unable to load your orders. Please log in again if your session has expired."
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        }

        fetchOrders();

        return () => {
            active = false;
        };
    }, []);

    if (loading) {
        return <div className="orders-state">Loading your orders...</div>;
    }

    if (error) {
        return <div className="orders-state orders-error">{error}</div>;
    }

    return (
        <main className="my-orders-page">
            <section className="orders-heading">
                <div>
                    <span className="orders-eyebrow">YOUR ACCOUNT</span>
                    <h1>My Orders</h1>
                    <p>View your bookings and access your event tickets.</p>
                </div>

                <Link to="/" className="orders-browse-link">
                    Explore Events
                </Link>
            </section>

            {orders.length === 0 ? (
                <section className="orders-empty">
                    <h2>No bookings yet</h2>
                    <p>Your event bookings will appear here.</p>
                    <Link to="/">Discover Events</Link>
                </section>
            ) : (
                <section className="orders-list">
                    {orders.map((order) => (
                        <article className="order-card" key={order.id}>
                            <div className="order-card-top">
                                <div>
                                    <span className="order-reference">
                                        BOOKING #{order.id}
                                    </span>
                                    <p className="order-date">
                                        Placed {formatDate(order.created_at)}
                                    </p>
                                </div>

                                <span
                                    className={`order-status status-${String(
                                        order.status
                                    ).toLowerCase()}`}
                                >
                                    {order.status}
                                </span>
                            </div>

                            <div className="order-card-content">
                                <div className="order-items-preview">
                                    {(order.items || []).map((item) => (
                                        <div className="order-item-preview" key={item.id}>
                                            <div>
                                                <strong>{item.event_title || `Event #${item.event}`}</strong>
                                                <span>{item.event_venue || "Venue unavailable"}</span>
                                                <span>Quantity: {item.quantity}</span>
                                            </div>
                                            <strong>{currency(item.subtotal)}</strong>
                                        </div>
                                    ))}
                                </div>

                                <div className="order-total">
                                    <span>Order total</span>
                                    <strong>{currency(order.total_amount)}</strong>
                                </div>
                            </div>

                            <div className="order-card-footer">
                                <span>
                                    {order.status === "CONFIRMED"
                                        ? "Your booking is confirmed."
                                        : order.status === "CANCELLED"
                                            ? "This booking has been cancelled."
                                            : "Your booking is awaiting confirmation."}
                                </span>

                                <Link to={`/orders/${order.id}`}>
                                    View Details
                                </Link>
                            </div>
                        </article>
                    ))}
                </section>
            )}
        </main>
    );
}

export default MyOrdersPage;
