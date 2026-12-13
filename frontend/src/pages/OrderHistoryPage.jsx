
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/api";
import "./OrderHistoryPage.css";

function formatCurrency(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
    }).format(Number(value || 0));
}

function formatDate(value) {
    return new Date(value).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}

function OrderHistoryPage() {
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isAuthenticated) {
            navigate("/login");
            return;
        }

        const fetchOrders = async () => {
            try {
                const response = await api.get("/orders/");
                setOrders(response.data.results || response.data);
            } catch (err) {
                setError(
                    err.response?.data?.detail ||
                    "We couldn't load your orders. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [isAuthenticated, navigate]);

    if (loading) {
        return (
            <main className="orders-page">
                <div className="orders-loading">
                    <span className="loading-spinner" />
                    <p>Gathering your experiences...</p>
                </div>
            </main>
        );
    }

    return (
        <main className="orders-page">
            <section className="orders-heading">
                <span className="orders-eyebrow">YOUR EVENT JOURNEY</span>
                <h1>My <span>Orders.</span></h1>
                <p>Your bookings, all in one place. Revisit the moments you're looking forward to.</p>
            </section>

            {error && <div className="orders-error">{error}</div>}

            {!error && orders.length === 0 && (
                <section className="orders-empty glass-surface">
                    <div className="empty-icon">✦</div>
                    <h2>Your next great experience awaits.</h2>
                    <p>You haven't placed any bookings yet. Discover something worth looking forward to.</p>
                    <Link to="/" className="orders-primary-button">
                        Explore events
                    </Link>
                </section>
            )}

            {orders.length > 0 && (
                <section className="orders-list">
                    <div className="orders-list-top">
                        <h2>Booking history</h2>
                        <span>{orders.length} {orders.length === 1 ? "booking" : "bookings"}</span>
                    </div>

                    {orders.map((order) => (
                        <article className="order-card glass-surface" key={order.id}>
                            <div className="order-card-top">
                                <div>
                                    <span className="order-reference">BOOKING #{order.id}</span>
                                    <p className="order-date">{formatDate(order.created_at)}</p>
                                </div>

                                <span className={`order-status status-${order.status?.toLowerCase()}`}>
                                    {order.status}
                                </span>
                            </div>

                            <div className="order-card-body">
                                <div className="order-event-list">
                                    {order.items?.map((item) => (
                                        <div className="order-event-row" key={item.id}>
                                            <div className="order-event-icon">✦</div>
                                            <div className="order-event-info">
                                                <strong>{item.event_title}</strong>
                                                <span>{item.quantity} {item.quantity === 1 ? "ticket" : "tickets"}</span>
                                            </div>
                                            <strong className="order-item-price">
                                                {formatCurrency(item.subtotal)}
                                            </strong>
                                        </div>
                                    ))}
                                </div>

                                <div className="order-total-row">
                                    <div>
                                        <span className="order-total-label">Total amount</span>
                                        <strong>{formatCurrency(order.total_amount)}</strong>
                                    </div>
                                    <Link
                                        to={`/order-confirmation/${order.id}`}
                                        className="order-view-button"
                                    >
                                        View details <span>→</span>
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </section>
            )}
        </main>
    );
}

export default OrderHistoryPage;
