
// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import "./Navbar.css";

// function Navbar() {
//     const { isAuthenticated, username, logout } = useAuth();
//     const navigate = useNavigate();

//     const handleLogout = () => {
//         logout();
//         navigate("/");
//     };

//     return (
//         <header className="site-header">
//             <nav className="navbar">
//                 <Link to="/" className="brand">
//                     <span className="brand-mark">E</span>
//                     <span>
//                         event<span className="brand-highlight">sphere</span>
//                     </span>
//                 </Link>

//                 <div className="nav-links">
//                     <NavLink to="/" end>Explore</NavLink>
//                     <NavLink to="/vip-events">VIP Experiences</NavLink>
//                 </div>

//                 <div className="nav-account">
//                     {isAuthenticated ? (
//                         <>
//                             <Link to="/cart" className="nav-cart-link">
//                                 My Cart
//                             </Link>

//                             <Link to="/orders" className="nav-cart-link">
//                                 My Orders
//                             </Link>

//                             <Link to="/profile" className="nav-cart-link">
//                                 My Profile
//                             </Link>

//                             <Link to="/organiser/dashboard">
//                                 Organiser Portal
//                             </Link>

//                             <Link to="/organiser/apply">
//                                 Become an Organiser
//                             </Link>

//                             <span className="nav-user">
//                                 Hi, {username}
//                             </span>

//                             <button
//                                 className="logout-button"
//                                 onClick={handleLogout}
//                             >
//                                 Logout
//                             </button>
//                             <Link to="/my-tickets">My Tickets</Link>
//                         </>
//                     ) : (
//                         <>
//                             <Link to="/login" className="nav-login">
//                                 Log in
//                             </Link>

//                             <Link to="/register" className="nav-register">
//                                 Get Started
//                             </Link>
//                         </>
//                     )}
//                 </div>
//             </nav>
//         </header>
//     );
// }

// export default Navbar;

import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
    const { isAuthenticated, username, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    const handleLogout = () => {
        closeMenu();
        logout();
        navigate("/");
    };

    return (
        <header className="site-header">
            <nav className="navbar">

                <Link to="/" className="brand" onClick={closeMenu}>
                    <span className="brand-mark">E</span>
                    <span>
                        event<span className="brand-highlight">sphere</span>
                    </span>
                </Link>

                <button
                    className={`menu-toggle ${menuOpen ? "menu-open" : ""}`}
                    type="button"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    aria-controls="navbar-menu"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <div
                    id="navbar-menu"
                    className={`navbar-menu ${menuOpen ? "navbar-menu-open" : ""}`}
                >
                    <div className="nav-links">
                        <NavLink to="/" end onClick={closeMenu}>
                            Explore
                        </NavLink>

                        <NavLink to="/vip-events" onClick={closeMenu}>
                            VIP Experiences
                        </NavLink>
                    </div>

                    <div className="nav-account">
                        {isAuthenticated ? (
                            <>
                                <span className="nav-user">
                                    Hi, {username}
                                </span>

                                <Link to="/cart" className="nav-cart-link" onClick={closeMenu}>
                                    My Cart
                                </Link>

                                <Link to="/my-tickets" onClick={closeMenu}>
                                    My Tickets
                                </Link>

                                <Link to="/orders" className="nav-cart-link" onClick={closeMenu}>
                                    My Orders
                                </Link>

                                <Link to="/profile" className="nav-cart-link" onClick={closeMenu}>
                                    My Profile
                                </Link>

                                <div className="nav-organiser-links">
                                    {/* <Link to="/organiser/dashboard" onClick={closeMenu}>
                                        Organiser Portal
                                    </Link> */}

                                    <Link to="/organiser/apply" onClick={closeMenu}>
                                        Become an Organiser
                                    </Link>
                                </div>

                                <button
                                    className="logout-button"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="nav-login"
                                    onClick={closeMenu}
                                >
                                    Log in
                                </Link>

                                <Link
                                    to="/register"
                                    className="nav-register"
                                    onClick={closeMenu}
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>

            </nav>
        </header>
    );
}

export default Navbar;
