
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import "./OrganiserDashboardPage.css";

function money(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(Number(value || 0));
}

function OrganiserDashboardPage() {
    const [data, setData] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get("/organiser/dashboard/")
            .then((response) => setData(response.data))
            .catch((err) => setError(
                err.response?.data?.detail || "Unable to load dashboard."
            ))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="organiser-loading">Loading dashboard...</div>;
    if (error) return <div className="organiser-page-error">{error}</div>;

    const summary = data?.summary || {};

    const stats = [
        ["Total events", summary.total_events ?? 0],
        ["Active events", summary.active_events ?? 0],
        ["Tickets sold", summary.tickets_sold ?? 0],
        ["Total orders", summary.total_orders ?? 0],
        ["Order value", money(summary.total_order_value)],
    ];

    return (
        <section className="organiser-dashboard">
            <div className="organiser-page-heading">
                <div>
                    <span>OVERVIEW</span>
                    <h1>Your dashboard</h1>
                    <p>Keep track of your events, bookings and sales.</p>
                </div>
                <Link to="/organiser/events/new" className="organiser-primary-button">
                    + Create event
                </Link>
            </div>

            <div className="organiser-stat-grid">
                {stats.map(([label, value]) => (
                    <article className="organiser-stat-card" key={label}>
                        <span>{label}</span>
                        <strong>{value}</strong>
                    </article>
                ))}
            </div>

            <div className="organiser-dashboard-grid">
                <section className="organiser-panel">
                    <div className="organiser-panel-heading">
                        <div>
                            <h2>Event performance</h2>
                            <p>Tickets and order value by event</p>
                        </div>
                        <Link to="/organiser/events">All events →</Link>
                    </div>

                    {data?.event_sales?.length ? (
                        <div className="organiser-table-wrap">
                            <table className="organiser-table">
                                <thead>
                                    <tr>
                                        <th>Event</th>
                                        <th>Tickets sold</th>
                                        <th>Order value</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.event_sales.map((event) => (
                                        <tr key={event.event_id}>
                                            <td>{event.title}</td>
                                            <td>{event.tickets_sold}</td>
                                            <td>{money(event.order_value)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="organiser-empty-text">Your event sales will appear here.</p>
                    )}
                </section>

                <section className="organiser-panel">
                    <div className="organiser-panel-heading">
                        <div>
                            <h2>Upcoming events</h2>
                            <p>Your next scheduled experiences</p>
                        </div>
                    </div>

                    {data?.upcoming_events?.length ? (
                        <div className="organiser-upcoming-list">
                            {data.upcoming_events.map((event) => (
                                <div className="organiser-upcoming-item" key={event.id}>
                                    <div>
                                        <strong>{event.title}</strong>
                                        <span>{event.venue}</span>
                                        <small>{new Date(event.event_date).toLocaleDateString("en-IN")}</small>
                                    </div>
                                    <Link to={`/organiser/events/${event.id}/edit`}>Edit</Link>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="organiser-empty-text">No upcoming events at the moment.</p>
                    )}
                </section>
            </div>

            <section className="organiser-panel organiser-recent-panel">
                <div className="organiser-panel-heading">
                    <div>
                        <h2>Recent orders</h2>
                        <p>Latest customer bookings for your events</p>
                    </div>
                    <Link to="/organiser/orders">View orders →</Link>
                </div>

                {data?.recent_orders?.length ? (
                    <div className="organiser-table-wrap">
                        <table className="organiser-table">
                            <thead>
                                <tr>
                                    <th>Order</th>
                                    <th>Customer</th>
                                    <th>Status</th>
                                    <th>Order value</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.recent_orders.map((order) => (
                                    <tr key={order.id}>
                                        <td>#{order.id}</td>
                                        <td>{order.customer}</td>
                                        <td><span className="organiser-order-status">{order.status}</span></td>
                                        <td>{money(order.organiser_total)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="organiser-empty-text">No orders yet.</p>
                )}
            </section>

            <p className="organiser-dashboard-disclaimer">
                Order value includes orders regardless of payment status. It is not confirmed payment revenue.
            </p>
        </section>
    );
}

export default OrganiserDashboardPage;
