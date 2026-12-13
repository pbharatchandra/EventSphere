
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/api";
import "./OrganiserApplicationPage.css";

const emptyForm = {
    organisation_name: "",
    description: "",
    contact_email: "",
    contact_phone: "",
    website: "",
};

function OrganiserApplicationPage() {
    const { isAuthenticated } = useAuth();

    const [form, setForm] = useState(emptyForm);
    const [application, setApplication] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isAuthenticated) {
            setLoading(false);
            return;
        }

        let cancelled = false;

        async function loadApplication() {
            try {
                const response = await api.get("/organiser/application-status/");

                if (!cancelled) {
                    setApplication(response.data);
                    setForm({
                        organisation_name: response.data.organisation_name || "",
                        description: response.data.description || "",
                        contact_email: response.data.contact_email || "",
                        contact_phone: response.data.contact_phone || "",
                        website: response.data.website || "",
                    });
                }
            } catch (err) {
                if (err.response?.status !== 404 && !cancelled) {
                    setError(err.response?.data?.detail || "Unable to check application status.");
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        loadApplication();

        return () => {
            cancelled = true;
        };
    }, [isAuthenticated]);

    const handleChange = (event) => {
        setForm((current) => ({
            ...current,
            [event.target.name]: event.target.value,
        }));
    };

    const submitApplication = async (event) => {
        event.preventDefault();
        setSaving(true);
        setError("");

        try {
            const response = await api.post("/organiser/apply/", form);
            setApplication(response.data);
        } catch (err) {
            const data = err.response?.data;
            setError(
                data && typeof data === "object"
                    ? Object.entries(data).map(([key, value]) =>
                        `${key}: ${Array.isArray(value) ? value.join(" ") : value}`
                    ).join(" | ")
                    : "Unable to submit your application."
            );
        } finally {
            setSaving(false);
        }
    };

    if (!isAuthenticated) {
        return (
            <main className="organiser-application-page">
                <section className="application-card">
                    <h1>Become an organiser</h1>
                    <p>Log in to your EventSphere account before submitting an application.</p>
                    <Link to="/login" className="application-button">Log in</Link>
                </section>
            </main>
        );
    }

    if (loading) {
        return <div className="organiser-loading">Checking your application...</div>;
    }

    if (application?.status === "APPROVED") {
        return (
            <main className="organiser-application-page">
                <section className="application-card">
                    <span className="application-symbol">✦</span>
                    <span className="application-status approved">APPROVED</span>
                    <h1>You're an organiser!</h1>
                    <p>Your application has been approved. You can now manage your events.</p>
                    <Link to="/organiser/dashboard" className="application-button">
                        Open organiser dashboard
                    </Link>
                </section>
            </main>
        );
    }

    if (application?.status === "PENDING") {
        return (
            <main className="organiser-application-page">
                <section className="application-card">
                    <span className="application-symbol">◷</span>
                    <span className="application-status pending">PENDING REVIEW</span>
                    <h1>Application received</h1>
                    <p>Your organiser application is awaiting administrator review.</p>
                    <div className="application-summary">
                        <strong>{application.organisation_name}</strong>
                        <span>Submitted: {new Date(application.submitted_at).toLocaleDateString("en-IN")}</span>
                    </div>
                    <Link to="/" className="application-secondary-link">Back to events</Link>
                </section>
            </main>
        );
    }

    return (
        <main className="organiser-application-page">
            <section className="application-form-card">
                <div className="application-form-heading">
                    <span>GROW WITH EVENTSPHERE</span>
                    <h1>Become an organiser.</h1>
                    <p>Tell us about your organisation. Our administration team will review your application.</p>
                </div>

                {error && <div className="profile-message profile-error">{error}</div>}

                {application?.status === "REJECTED" && (
                    <div className="application-rejected">
                        Your previous application was rejected. You can submit a new application for review.
                    </div>
                )}

                <form onSubmit={submitApplication}>
                    <label>
                        Organisation name *
                        <input
                            name="organisation_name"
                            value={form.organisation_name}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Organisation description
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            rows={4}
                        />
                    </label>

                    <label>
                        Contact email *
                        <input
                            type="email"
                            name="contact_email"
                            value={form.contact_email}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Contact phone
                        <input
                            name="contact_phone"
                            value={form.contact_phone}
                            onChange={handleChange}
                        />
                    </label>

                    <label>
                        Website
                        <input
                            type="url"
                            name="website"
                            value={form.website}
                            onChange={handleChange}
                            placeholder="https://"
                        />
                    </label>

                    <button type="submit" disabled={saving}>
                        {saving ? "Submitting..." : "Submit application"}
                    </button>
                </form>
            </section>
        </main>
    );
}

export default OrganiserApplicationPage;
