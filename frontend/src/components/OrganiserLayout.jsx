
import { NavLink, Outlet, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./OrganiserLayout.css";

function OrganiserLayout() {
    const { username } = useAuth();

    return (
        <div className="organiser-shell">
            <aside className="organiser-sidebar">
                <Link to="/" className="organiser-brand">
                    <span className="organiser-brand-icon">E</span>
                    EventSphere
                </Link>

                <div className="organiser-sidebar-label">ORGANISER WORKSPACE</div>

                <nav className="organiser-nav">
                    <NavLink to="/organiser/dashboard">Dashboard</NavLink>
                    <NavLink to="/organiser/events">My Events</NavLink>
                    <NavLink to="/organiser/events/new">Create Event</NavLink>
                    <NavLink to="/organiser/orders">Orders & Sales</NavLink>
                </nav>

                <div className="organiser-sidebar-bottom">
                    <span>Signed in as</span>
                    <strong>{username || "Organiser"}</strong>
                    <Link to="/">← Back to EventSphere</Link>
                    <NavLink to="/organiser/verify-tickets">
                        Verify Tickets
                    </NavLink>
                </div>
            </aside>

            <main className="organiser-main">
                <header className="organiser-topbar">
                    <div>
                        <span>EVENTSPHERE / ORGANISER</span>
                        <strong>Organiser workspace</strong>
                    </div>
                    <Link to="/profile">My account ↗</Link>
                </header>

                <div className="organiser-content">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}

export default OrganiserLayout;
