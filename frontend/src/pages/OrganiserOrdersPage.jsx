
import { useEffect, useState } from "react";
import api from "../api/api";
import "./OrganiserOrdersPage.css";

function money(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
    }).format(Number(value || 0));
}

function OrganiserOrdersPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        api.get("/organiser/orders/")
            .then((response) => setOrders(response.data.results || response.data))
            .catch((err) => setError(
                err.response?.data?.detail || "Unable to load organiser orders."
            ))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="organiser-loading">Loading orders...</div>;

    return (
        <section className="organiser-orders-page">
            <div className="organiser-page-heading">
                <div>
                    <span>BOOKING MANAGEMENT</span>
                    <h1>Orders & sales</h1>
                    <p>Review customer bookings for your events.</p>
                </div>
            </div>

            {error && <div className="organiser-page-error">{error}</div>}

            {!error && orders.length === 0 ? (
                <div className="organiser-orders-empty">
                    <h2>No orders yet</h2>
                    <p>Customer bookings will appear here when someone books your events.</p>
                </div>
            ) : (
                <div className="organiser-order-list">
                    {orders.map((order) => (
                        <article className="organiser-order-card" key={order.id}>
                            <div className="organiser-order-card-heading">
                                <div>
                                    <span>ORDER #{order.id}</span>
                                    <h2>{order.customer}</h2>
                                    <small>{new Date(order.created_at).toLocaleString("en-IN")}</small>
                                </div>
                                <div className="organiser-order-total">
                                    <span>Your event order value</span>
                                    <strong>{money(order.organiser_total)}</strong>
                                    <small>{order.status}</small>
                                </div>
                            </div>

                            <div className="organiser-order-items">
                                {order.items?.map((item) => (
                                    <div className="organiser-order-item" key={item.id}>
                                        <div>
                                            <strong>{item.event_title}</strong>
                                            <span>{item.event_venue}</span>
                                            <small>{item.quantity} ticket(s) × {money(item.unit_price)}</small>
                                        </div>
                                        <strong>{money(item.subtotal)}</strong>
                                    </div>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            )}

            <p className="organiser-dashboard-disclaimer">
                These figures represent order values, not verified payment receipts. Payments are not yet processed by a gateway.
            </p>
        </section>
    );
}

export default OrganiserOrdersPage;
