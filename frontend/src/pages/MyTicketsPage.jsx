
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import api from "../api/api";
import "./MyTicketsPage.css";

function MyTicketsPage() {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function loadTickets() {
            try {
                const response = await api.get("/tickets/my/");

                if (active) {
                    setTickets(response.data.results || response.data);
                }
            } catch (err) {
                if (active) {
                    setError(
                        err.response?.data?.detail ||
                        "Unable to load your tickets."
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        }

        loadTickets();

        return () => {
            active = false;
        };
    }, []);

    if (loading) {
        return <p className="tickets-state">Loading your tickets...</p>;
    }

    if (error) {
        return <p className="tickets-state tickets-error">{error}</p>;
    }

    return (
        <main className="my-tickets-page">
            <header className="my-tickets-heading">
                <span>EVENTSPHERE TICKETING</span>
                <h1>My Tickets</h1>
                <p>Your event passes and entry information.</p>
            </header>

            {tickets.length === 0 ? (
                <section className="tickets-empty">
                    <h2>No tickets issued yet</h2>
                    <p>
                        Tickets appear here after an order is confirmed.
                        Pending bookings do not have valid entry tickets.
                    </p>
                </section>
            ) : (
                <section className="tickets-grid">
                    {tickets.map((ticket) => (
                        <article className="ticket-card" key={ticket.id}>
                            <div className="ticket-card-heading">
                                <div>
                                    <span>EVENT PASS</span>
                                    <h2>{ticket.event_title}</h2>
                                    <p>{ticket.event_venue}</p>
                                </div>

                                <span className={`ticket-status ticket-${ticket.status.toLowerCase()}`}>
                                    {ticket.status}
                                </span>
                            </div>

                            <div className="ticket-information">
                                <p>
                                    <span>Ticket number</span>
                                    <strong>{ticket.ticket_number}</strong>
                                </p>

                                <p>
                                    <span>Booking reference</span>
                                    <strong>#{ticket.order_id}</strong>
                                </p>

                                <p>
                                    <span>Ticket</span>
                                    <strong>#{ticket.sequence}</strong>
                                </p>

                                <p>
                                    <span>Event date</span>
                                    <strong>
                                        {new Date(ticket.event_date).toLocaleString("en-IN", {
                                            dateStyle: "medium",
                                            timeStyle: "short",
                                        })}
                                    </strong>
                                </p>
                            </div>

                            <div className="ticket-qr-section">
                                {ticket.status === "VALID" ? (
                                    <>
                                        <QRCodeSVG
                                            value={`ES-TICKET:${ticket.ticket_number}`}
                                            size={170}
                                            level="H"
                                            includeMargin
                                        />
                                        <p>Present this QR code at the event entrance.</p>
                                    </>
                                ) : (
                                    <p className="ticket-inactive-message">
                                        {ticket.status === "USED"
                                            ? "This ticket has already been used."
                                            : "This ticket has been cancelled."}
                                    </p>
                                )}
                            </div>

                            <div className="ticket-card-footer">
                                EventSphere · Official Event Pass
                            </div>
                        </article>
                    ))}
                </section>
            )}
        </main>
    );
}

export default MyTicketsPage;
