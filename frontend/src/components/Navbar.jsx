
import { Link, useNavigate } from "react-router-dom";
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
        <nav className="navbar">
            <Link to="/" className="brand">
                EventSphere
            </Link>

            <div className="nav-links">
                <Link to="/">Events</Link>
                <Link to="/vip-events">VIP Events</Link>

                {isAuthenticated ? (
                    <>
                        <span className="nav-user">Hi, {username}</span>
                        <Link to="/cart">Cart</Link>
                        <button className="logout-button" onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
