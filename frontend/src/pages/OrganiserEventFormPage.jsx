
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api/api";
import "./OrganiserEventFormPage.css";

const initialForm = {
    title: "",
    description: "",
    category: "MUSIC",
    venue: "",
    event_date: "",
    ticket_price: "",
    available_tickets: "",
    image: "",
    is_vip_pass: false,
    is_active: true,
};

function OrganiserEventFormPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = Boolean(id);

    const [form, setForm] = useState(initialForm);
    const [loading, setLoading] = useState(isEditing);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isEditing) return;

        let cancelled = false;

        api.get(`/organiser/events/${id}/`)
            .then((response) => {
                if (cancelled) return;

                const event = response.data;

                setForm({
                    title: event.title || "",
                    description: event.description || "",
                    category: event.category || "MUSIC",
                    venue: event.venue || "",
                    event_date: event.event_date
                        ? new Date(new Date(event.event_date).getTime() -
                            new Date(event.event_date).getTimezoneOffset() * 60000)
                            .toISOString().slice(0, 16)
                        : "",
                    ticket_price: event.ticket_price || "",
                    available_tickets: event.available_tickets ?? "",
                    image: event.image || "",
                    is_vip_pass: Boolean(event.is_vip_pass),
                    is_active: Boolean(event.is_active),
                });
            })
            .catch((err) => {
                if (!cancelled) {
                    setError(err.response?.data?.detail || "Unable to load this event.");
                }
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [id, isEditing]);

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setForm((current) => ({
            ...current,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSaving(true);
        setError("");

        try {
            const payload = {
                ...form,
                event_date: new Date(form.event_date).toISOString(),
                ticket_price: Number(form.ticket_price),
                available_tickets: Number(form.available_tickets),
            };

            if (isEditing) {
                await api.patch(`/organiser/events/${id}/`, payload);
            } else {
                await api.post("/organiser/events/", payload);
            }

            navigate("/organiser/events");
        } catch (err) {
            const data = err.response?.data;

            if (data && typeof data === "object") {
                setError(
                    Object.entries(data)
                        .map(([field, messages]) =>
                            `${field}: ${Array.isArray(messages) ? messages.join(" ") : messages}`
                        )
                        .join(" | ")
                );
            } else {
                setError("Unable to save the event. Please try again.");
            }
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="organiser-loading">Loading event details...</div>;
    }

    return (
        <section className="organiser-event-form-page">
            <div className="organiser-page-heading">
                <div>
                    <span>EVENT MANAGEMENT</span>
                    <h1>{isEditing ? "Edit event" : "Create an event"}</h1>
                    <p>Provide the details your attendees need to know.</p>
                </div>
                <Link to="/organiser/events" className="organiser-back-link">
                    ← Back to events
                </Link>
            </div>

            {error && <div className="organiser-page-error">{error}</div>}

            <form className="organiser-event-form" onSubmit={handleSubmit}>
                <div className="organiser-form-section">
                    <h2>Event information</h2>
                    <p>Tell people what makes your event worth attending.</p>

                    <label>
                        Event title *
                        <input
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            required
                            maxLength={255}
                            placeholder="Enter event title"
                        />
                    </label>

                    <label>
                        Description
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            rows={5}
                            placeholder="Describe your event..."
                        />
                    </label>

                    <div className="organiser-form-grid">
                        <label>
                            Category *
                            <select name="category" value={form.category} onChange={handleChange}>
                                {["MUSIC", "TECHNOLOGY", "BUSINESS", "SPORTS", "ARTS", "FOOD", "OTHER"].map((item) => (
                                    <option value={item} key={item}>{item}</option>
                                ))}
                            </select>
                        </label>

                        <label>
                            Venue *
                            <input
                                name="venue"
                                value={form.venue}
                                onChange={handleChange}
                                required
                                placeholder="Event venue"
                            />
                        </label>
                    </div>

                    <label>
                        Event image URL
                        <input
                            type="url"
                            name="image"
                            value={form.image}
                            onChange={handleChange}
                            placeholder="https://example.com/event-image.jpg"
                        />
                    </label>
                </div>

                <div className="organiser-form-section">
                    <h2>Schedule and tickets</h2>
                    <p>Set the event date, ticket price and available inventory.</p>

                    <div className="organiser-form-grid">
                        <label>
                            Event date and time *
                            <input
                                type="datetime-local"
                                name="event_date"
                                value={form.event_date}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label>
                            Ticket price (₹) *
                            <input
                                type="number"
                                name="ticket_price"
                                value={form.ticket_price}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                                required
                            />
                        </label>

                        <label>
                            Available tickets *
                            <input
                                type="number"
                                name="available_tickets"
                                value={form.available_tickets}
                                onChange={handleChange}
                                min="0"
                                step="1"
                                required
                            />
                        </label>
                    </div>
                </div>

                <div className="organiser-form-section">
                    <h2>Publishing options</h2>

                    <label className="organiser-checkbox-field">
                        <input
                            type="checkbox"
                            name="is_active"
                            checked={form.is_active}
                            onChange={handleChange}
                        />
                        <span>Make this event active and visible to attendees</span>
                    </label>

                    <label className="organiser-checkbox-field">
                        <input
                            type="checkbox"
                            name="is_vip_pass"
                            checked={form.is_vip_pass}
                            onChange={handleChange}
                        />
                        <span>Make this a VIP-only event</span>
                    </label>
                </div>

                <div className="organiser-form-actions">
                    <Link to="/organiser/events">Cancel</Link>
                    <button type="submit" disabled={saving}>
                        {saving ? "Saving..." : isEditing ? "Save changes" : "Create event"}
                    </button>
                </div>
            </form>
        </section>
    );
}

export default OrganiserEventFormPage;
