
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/api";
import "./CheckoutPage.css";

function CheckoutPage() {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        payment_method: "UPI",
        ticket_format: "E_TICKET",
        delivery_address: "",
    });

    useEffect(() => {
        if (!isAuthenticated) {
            navigate("/login");
            return;
        }

        const fetchCart = async () => {
            try {
                const response = await api.get("/cart/");
                setCart(response.data);
            } catch (err) {
                setError("Unable to load your cart. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchCart();
    }, [isAuthenticated, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!cart || cart.items.length === 0) {
            setError("Your cart is empty.");
            return;
        }

        if (
            formData.ticket_format === "PHYSICAL" &&
            !formData.delivery_address.trim()
        ) {
            setError("Please enter your delivery address.");
            return;
        }

        setSubmitting(true);

        try {
            const response = await api.post("/orders/checkout/", {
                payment_method: formData.payment_method,
                ticket_format: formData.ticket_format,
                delivery_address: formData.delivery_address,
            });

            navigate(`/order-confirmation/${response.data.id}`);
        } catch (err) {
            const data = err.response?.data;

            const message =
                data?.detail ||
                data?.non_field_errors?.[0] ||
                "Checkout failed. Please check your cart and try again.";

            setError(message);
        } finally {
            setSubmitting(false);
        }
    };

    if (!isAuthenticated) return null;

    if (loading) {
        return <p className="checkout-loading">Preparing your checkout...</p>;
    }

    if (!cart || cart.items.length === 0) {
        return (
            <main className="checkout-page">
                <div className="checkout-empty">
                    <h1>Your cart is empty</h1>
                    <p>Add some event tickets before proceeding to checkout.</p>
                    <Link to="/" className="checkout-primary-button">
                        Explore Events
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="checkout-page">
            <div className="checkout-heading">
                <span className="checkout-eyebrow">ALMOST THERE</span>
                <h1>Complete your booking</h1>
                <p>Review your tickets and choose your checkout preferences.</p>
            </div>

            <div className="checkout-layout">
                <form className="checkout-form" onSubmit={handleSubmit}>
                    <section className="checkout-section">
                        <div className="checkout-section-heading">
                            <span className="checkout-step">01</span>
                            <div>
                                <h2>Ticket format</h2>
                                <p>Choose how you would like to receive your tickets.</p>
                            </div>
                        </div>

                        <div className="checkout-choice-grid">
                            <label
                                className={`checkout-choice ${formData.ticket_format === "E_TICKET" ? "selected" : ""
                                    }`}
                            >
                                <input
                                    type="radio"
                                    name="ticket_format"
                                    value="E_TICKET"
                                    checked={formData.ticket_format === "E_TICKET"}
                                    onChange={handleChange}
                                />
                                <span className="checkout-choice-icon">✉</span>
                                <strong>E-ticket</strong>
                                <small>Digital ticket</small>
                            </label>

                            <label
                                className={`checkout-choice ${formData.ticket_format === "PHYSICAL" ? "selected" : ""
                                    }`}
                            >
                                <input
                                    type="radio"
                                    name="ticket_format"
                                    value="PHYSICAL"
                                    checked={formData.ticket_format === "PHYSICAL"}
                                    onChange={handleChange}
                                />
                                <span className="checkout-choice-icon">▣</span>
                                <strong>Physical ticket</strong>
                                <small>Delivery to your address</small>
                            </label>
                        </div>

                        {formData.ticket_format === "PHYSICAL" && (
                            <div className="checkout-field">
                                <label htmlFor="delivery_address">
                                    Delivery address
                                </label>
                                <textarea
                                    id="delivery_address"
                                    name="delivery_address"
                                    value={formData.delivery_address}
                                    onChange={handleChange}
                                    placeholder="Enter your complete delivery address"
                                    rows="4"
                                    required
                                />
                            </div>
                        )}
                    </section>

                    <section className="checkout-section">
                        <div className="checkout-section-heading">
                            <span className="checkout-step">02</span>
                            <div>
                                <h2>Payment preference</h2>
                                <p>Select your preferred payment method.</p>
                            </div>
                        </div>

                        <div className="checkout-payment-options">
                            <label className="checkout-payment-option">
                                <input
                                    type="radio"
                                    name="payment_method"
                                    value="UPI"
                                    checked={formData.payment_method === "UPI"}
                                    onChange={handleChange}
                                />
                                <span>
                                    <strong>UPI</strong>
                                    <small>Unified Payments Interface</small>
                                </span>
                            </label>

                            <label className="checkout-payment-option">
                                <input
                                    type="radio"
                                    name="payment_method"
                                    value="CARD"
                                    checked={formData.payment_method === "CARD"}
                                    onChange={handleChange}
                                />
                                <span>
                                    <strong>Credit / Debit Card</strong>
                                    <small>Card payment preference</small>
                                </span>
                            </label>

                            <label className="checkout-payment-option">
                                <input
                                    type="radio"
                                    name="payment_method"
                                    value="NETBANKING"
                                    checked={formData.payment_method === "NETBANKING"}
                                    onChange={handleChange}
                                />
                                <span>
                                    <strong>Net Banking</strong>
                                    <small>Internet banking preference</small>
                                </span>
                            </label>
                        </div>
                    </section>

                    <div className="checkout-notice">
                        This is a demonstration checkout. No actual payment will be
                        collected or processed.
                    </div>

                    {error && <div className="checkout-error">{error}</div>}

                    <button
                        type="submit"
                        className="checkout-submit-button"
                        disabled={submitting}
                    >
                        {submitting ? "Processing booking..." : "Place booking"}
                    </button>

                    <Link to="/cart" className="checkout-back-link">
                        ← Return to cart
                    </Link>
                </form>

                <aside className="checkout-summary">
                    <span className="checkout-summary-label">YOUR ORDER</span>
                    <h2>Booking summary</h2>

                    <div className="checkout-summary-items">
                        {cart.items.map((item) => (
                            <div className="checkout-summary-item" key={item.id}>
                                <div>
                                    <strong>{item.event_title}</strong>
                                    <small>
                                        {item.quantity} ticket(s) × ₹{item.ticket_price}
                                    </small>
                                </div>
                                <strong>₹{item.subtotal}</strong>
                            </div>
                        ))}
                    </div>

                    <div className="checkout-summary-total">
                        <span>Total tickets</span>
                        <strong>{cart.total_items}</strong>
                    </div>

                    <div className="checkout-summary-total checkout-grand-total">
                        <span>Total amount</span>
                        <strong>₹{cart.cart_total}</strong>
                    </div>

                    <p className="checkout-summary-footnote">
                        Your final order amount is calculated and verified by the server.
                    </p>
                </aside>
            </div>
        </main>
    );
}

export default CheckoutPage;
