
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
    const { isAuthenticated, username, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <header className="site-header">
            <nav className="navbar">
                <Link to="/" className="brand">
                    <span className="brand-mark">E</span>
                    <span>
                        event<span className="brand-highlight">sphere</span>
                    </span>
                </Link>

                <div className="nav-links">
                    <NavLink to="/" end>Explore</NavLink>
                    <NavLink to="/vip-events">VIP Experiences</NavLink>
                </div>

                <div className="nav-account">
                    {isAuthenticated ? (
                        <>
                            <Link to="/cart" className="nav-cart-link">
                                My Cart
                            </Link>

                            <Link to="/orders" className="nav-cart-link">
                                My Orders
                            </Link>

                            <Link to="/profile" className="nav-cart-link">
                                My Profile
                            </Link>

                            <Link to="/organiser/dashboard">
                                Organiser Portal
                            </Link>

                            <Link to="/organiser/apply">
                                Become an Organiser
                            </Link>

                            <span className="nav-user">
                                Hi, {username}
                            </span>

                            <button
                                className="logout-button"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                            <Link to="/my-tickets">My Tickets</Link>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-login">
                                Log in
                            </Link>

                            <Link to="/register" className="nav-register">
                                Get Started
                            </Link>
                        </>
                    )}
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
