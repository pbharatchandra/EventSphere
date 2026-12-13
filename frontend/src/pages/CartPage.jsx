
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/api";
import "./CartPage.css";

function CartPage() {
    const { isAuthenticated } = useAuth();

    const [cart, setCart] = useState({
        items: [],
        total_items: 0,
        cart_total: "0.00",
    });

    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);
    const [error, setError] = useState("");

    const fetchCart = async () => {
        try {
            setError("");
            const response = await api.get("/cart/");
            setCart(response.data);
        } catch (err) {
            setError("Unable to load your cart. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            fetchCart();
        } else {
            setLoading(false);
        }
    }, [isAuthenticated]);

    const updateQuantity = async (item, newQuantity) => {
        if (newQuantity < 1) return;

        setUpdatingId(item.id);
        setError("");

        try {
            await api.patch(`/cart/${item.id}/`, {
                quantity: newQuantity,
            });
            await fetchCart();
        } catch (err) {
            const data = err.response?.data;
            const message =
                data?.quantity?.[0] ||
                data?.detail ||
                "Unable to update quantity. Please try again.";

            setError(message);
        } finally {
            setUpdatingId(null);
        }
    };

    const removeItem = async (itemId) => {
        setUpdatingId(itemId);
        setError("");

        try {
            await api.delete(`/cart/${itemId}/remove/`);
            await fetchCart();
        } catch (err) {
            setError("Unable to remove this item. Please try again.");
        } finally {
            setUpdatingId(null);
        }
    };

    if (!isAuthenticated) {
        return (
            <main className="cart-page">
                <div className="cart-empty">
                    <h1>Your Shopping Cart</h1>
                    <p>Please log in to view and manage your cart.</p>
                    <Link to="/login" className="cart-primary-button">
                        Login
                    </Link>
                </div>
            </main>
        );
    }

    if (loading) {
        return <p className="cart-message">Loading your cart...</p>;
    }

    return (
        <main className="cart-page">
            <h1>Your Shopping Cart</h1>
            <p className="cart-subtitle">
                Review your tickets before proceeding to checkout.
            </p>

            {error && <div className="cart-error">{error}</div>}

            {cart.items.length === 0 ? (
                <div className="cart-empty">
                    <h2>Your cart is empty</h2>
                    <p>Discover events and add tickets to your cart.</p>
                    <Link to="/" className="cart-primary-button">
                        Explore Events
                    </Link>
                </div>
            ) : (
                <div className="cart-layout">
                    <section className="cart-items">
                        {cart.items.map((item) => (
                            <article className="cart-item" key={item.id}>
                                <div className="cart-item-info">
                                    <h2>{item.event_title}</h2>
                                    <p>{item.event_venue}</p>
                                    <p>Price per ticket: ₹{item.ticket_price}</p>
                                    <p>
                                        Subtotal: <strong>₹{item.subtotal}</strong>
                                    </p>
                                </div>

                                <div className="cart-item-actions">
                                    <div className="quantity-control">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                updateQuantity(item, item.quantity - 1)
                                            }
                                            disabled={updatingId === item.id || item.quantity <= 1}
                                        >
                                            −
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                updateQuantity(item, item.quantity + 1)
                                            }
                                            disabled={updatingId === item.id}
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        type="button"
                                        className="cart-remove-button"
                                        onClick={() => removeItem(item.id)}
                                        disabled={updatingId === item.id}
                                    >
                                        {updatingId === item.id ? "Please wait..." : "Remove"}
                                    </button>
                                </div>
                            </article>
                        ))}
                    </section>

                    <aside className="cart-summary">
                        <h2>Order Summary</h2>

                        <div className="cart-summary-row">
                            <span>Total Tickets</span>
                            <strong>{cart.total_items}</strong>
                        </div>

                        <div className="cart-summary-row cart-total-row">
                            <span>Total Amount</span>
                            <strong>₹{cart.cart_total}</strong>
                        </div>

                        <Link to="/checkout" className="cart-checkout-button">
                            Proceed to Checkout
                        </Link>

                        <Link to="/" className="cart-continue-link">
                            Continue Shopping
                        </Link>
                    </aside>
                </div>
            )}
        </main>
    );
}

export default CartPage;
