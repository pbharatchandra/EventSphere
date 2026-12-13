
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/api";
import "./ProfilePage.css";

function ProfilePage() {
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const [profile, setProfile] = useState(null);
    const [form, setForm] = useState({
        first_name: "",
        last_name: "",
        email: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        if (!isAuthenticated) {
            navigate("/login");
            return;
        }

        let cancelled = false;

        async function loadProfile() {
            try {
                const response = await api.get("/users/profile/");

                if (!cancelled) {
                    setProfile(response.data);
                    setForm({
                        first_name: response.data.first_name || "",
                        last_name: response.data.last_name || "",
                        email: response.data.email || "",
                    });
                }
            } catch (err) {
                if (!cancelled) {
                    setError(
                        err.response?.data?.detail ||
                        "Unable to load your profile. Please try again."
                    );
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        loadProfile();

        return () => {
            cancelled = true;
        };
    }, [isAuthenticated, navigate]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((current) => ({
            ...current,
            [name]: value,
        }));

        setSuccess("");
        setError("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSaving(true);
        setError("");
        setSuccess("");

        try {
            const response = await api.patch("/users/profile/", form);

            setProfile(response.data);
            setForm({
                first_name: response.data.first_name || "",
                last_name: response.data.last_name || "",
                email: response.data.email || "",
            });

            setSuccess("Your profile has been updated successfully.");
        } catch (err) {
            const data = err.response?.data;

            if (data && typeof data === "object") {
                const messages = Object.entries(data)
                    .map(([field, errors]) => {
                        const message = Array.isArray(errors)
                            ? errors.join(" ")
                            : String(errors);

                        return `${field}: ${message}`;
                    })
                    .join(" ");

                setError(messages || "Unable to update your profile.");
            } else {
                setError("Unable to update your profile. Please try again.");
            }
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <main className="profile-page">
                <div className="profile-loading">Loading your profile...</div>
            </main>
        );
    }

    if (!profile) {
        return (
            <main className="profile-page">
                <div className="profile-message profile-error">
                    {error || "Profile information is unavailable."}
                </div>
            </main>
        );
    }

    const initials =
        `${profile.first_name?.[0] || ""}${profile.last_name?.[0] || ""}`
            .toUpperCase() || profile.username?.[0]?.toUpperCase() || "U";

    return (
        <main className="profile-page">
            <section className="profile-heading">
                <span className="profile-eyebrow">YOUR ACCOUNT</span>
                <h1>Your profile<span>.</span></h1>
                <p>Manage your personal information and account details.</p>
            </section>

            <div className="profile-layout">
                <aside className="profile-sidebar">
                    <div className="profile-identity-card">
                        <div className="profile-avatar">{initials}</div>

                        <h2>
                            {profile.first_name || profile.last_name
                                ? `${profile.first_name} ${profile.last_name}`.trim()
                                : profile.username}
                        </h2>

                        <p>@{profile.username}</p>

                        <div className="profile-role">
                            {profile.role}
                        </div>

                        <div className="profile-vip">
                            <span>{profile.is_vip ? "✦" : "◇"}</span>
                            {profile.is_vip ? "VIP Member" : "Standard Member"}
                        </div>
                    </div>

                    <div className="profile-sidebar-note">
                        <span>✦</span>
                        <p>Your EventSphere account is your home for discovering and managing experiences.</p>
                    </div>
                </aside>

                <section className="profile-form-card">
                    <div className="profile-form-heading">
                        <div>
                            <span className="profile-section-label">PERSONAL INFORMATION</span>
                            <h2>Account details</h2>
                            <p>Keep your contact information up to date.</p>
                        </div>
                    </div>

                    {error && (
                        <div className="profile-message profile-error">{error}</div>
                    )}

                    {success && (
                        <div className="profile-message profile-success">{success}</div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="profile-form-grid">
                            <label className="profile-field">
                                <span>First name</span>
                                <input
                                    type="text"
                                    name="first_name"
                                    value={form.first_name}
                                    onChange={handleChange}
                                    placeholder="Enter first name"
                                    maxLength={150}
                                />
                            </label>

                            <label className="profile-field">
                                <span>Last name</span>
                                <input
                                    type="text"
                                    name="last_name"
                                    value={form.last_name}
                                    onChange={handleChange}
                                    placeholder="Enter last name"
                                    maxLength={150}
                                />
                            </label>

                            <label className="profile-field profile-field-full">
                                <span>Email address</span>
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="Enter email address"
                                    required
                                />
                            </label>

                            <label className="profile-field profile-field-full">
                                <span>Username</span>
                                <input
                                    type="text"
                                    value={profile.username}
                                    disabled
                                />
                                <small>Your username cannot currently be changed.</small>
                            </label>
                        </div>

                        <div className="profile-form-footer">
                            <span>Changes are saved to your account.</span>

                            <button type="submit" disabled={saving}>
                                {saving ? "Saving changes..." : "Save changes"}
                                {!saving && <span>→</span>}
                            </button>
                        </div>
                    </form>
                </section>
            </div>
        </main>
    );
}

export default ProfilePage;
