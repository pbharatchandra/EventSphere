
import { useState } from "react";
import api from "../api/api";
import "./VerifyTicketsPage.css";

function VerifyTicketsPage() {
    const [ticketNumber, setTicketNumber] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const verifyTicket = async (event) => {
        event.preventDefault();

        if (!ticketNumber.trim()) return;

        setLoading(true);
        setResult(null);

        try {
            const response = await api.post("/tickets/verify/", {
                ticket_number: ticketNumber.trim().replace(/^ES-TICKET:/, ""),
            });

            setResult({
                success: response.data.valid,
                message: response.data.detail,
                ticket: response.data.ticket,
            });
        } catch (err) {
            setResult({
                success: false,
                message:
                    err.response?.data?.detail ||
                    "Ticket verification failed.",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="verify-tickets-page">
            <section className="verify-ticket-card">
                <span className="verify-eyebrow">EVENT MANAGEMENT</span>
                <h1>Verify Entry Ticket</h1>
                <p>
                    Enter the ticket number to validate a guest's entry.
                </p>

                <form onSubmit={verifyTicket}>
                    <label htmlFor="ticket-number">
                        Ticket number or QR content
                    </label>

                    <input
                        id="ticket-number"
                        value={ticketNumber}
                        onChange={(event) => setTicketNumber(event.target.value)}
                        placeholder="Enter ticket number"
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Verifying..." : "Verify Ticket"}
                    </button>
                </form>

                {result && (
                    <div className={`verification-result ${result.success ? "verification-success" : "verification-failed"}`}>
                        <h2>{result.success ? "Entry Allowed" : "Entry Denied"}</h2>
                        <p>{result.message}</p>

                        {result.ticket && (
                            <div className="verified-ticket-info">
                                <p>
                                    <strong>Event:</strong>{" "}
                                    {result.ticket.event_title}
                                </p>
                                <p>
                                    <strong>Attendee:</strong>{" "}
                                    {result.ticket.attendee_username || "Verified attendee"}
                                </p>
                                <p>
                                    <strong>Ticket:</strong>{" "}
                                    {result.ticket.ticket_number}
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </section>
        </main>
    );
}

export default VerifyTicketsPage;
