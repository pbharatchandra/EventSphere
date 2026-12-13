
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-main">
                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        <span className="footer-brand-mark">E</span>
                        <span>
                            event<span>sphere</span>
                        </span>
                    </Link>

                    <p>
                        Discover extraordinary experiences, connect with
                        people and make every moment memorable.
                    </p>
                </div>

                <div className="footer-column">
                    <h3>Explore</h3>
                    <Link to="/">All Events</Link>
                    <Link to="/vip-events">VIP Experiences</Link>
                </div>

                <div className="footer-column">
                    <h3>Your Account</h3>
                    <Link to="/login">Log in</Link>
                    <Link to="/register">Create an Account</Link>
                    <Link to="/my-tickets">My Tickets</Link>
                    <Link to="/orders">My Orders</Link>
                </div>

                <div className="footer-column">
                    <h3>For Organisers</h3>
                    <Link to="/organiser/apply">Become an Organiser</Link>
                    <Link to="/organiser/dashboard">Organiser Portal</Link>
                </div>
            </div>

            <div className="footer-bottom">
                <span>© {new Date().getFullYear()} EventSphere. All rights reserved.</span>
                <span>Made for moments worth remembering.</span>
            </div>
        </footer>
    );
}

export default Footer;
