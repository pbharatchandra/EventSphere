
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import EventsPage from "./pages/EventsPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import VIPEventsPage from "./pages/VIPEventsPage";
import EventDetailsPage from "./pages/EventDetailsPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderConfirmationPage from "./pages/OrderConfirmationPage";
import OrderHistoryPage from "./pages/OrderHistoryPage";
import ProfilePage from "./pages/ProfilePage";
import OrganiserGuard from "./components/OrganiserGuard";
import OrganiserLayout from "./components/OrganiserLayout";

import OrganiserApplicationPage from "./pages/OrganiserApplicationPage";
import OrganiserDashboardPage from "./pages/OrganiserDashboardPage";
import OrganiserEventsPage from "./pages/OrganiserEventsPage";
import OrganiserEventFormPage from "./pages/OrganiserEventFormPage";
import OrganiserOrdersPage from "./pages/OrganiserOrdersPage";
import MyOrdersPage from "./pages/MyOrdersPage";
import OrderDetailsPage from "./pages/OrderDetailsPage";
import MyTicketsPage from "./pages/MyTicketsPage";
import VerifyTicketsPage from "./pages/VerifyTicketsPage";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<EventsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/vip-events" element={<VIPEventsPage />} />
        <Route path="/events/:id" element={<EventDetailsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />

        <Route
          path="/order-confirmation/:id"
          element={<OrderConfirmationPage />}
        />

        <Route path="*" element={<h1 className="container">Page not found</h1>} />

        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/organiser/apply" element={<OrganiserApplicationPage />} />

        <Route element={<OrganiserGuard />}>
          <Route path="/organiser" element={<OrganiserLayout />}>
            <Route index element={<OrganiserDashboardPage />} />
            <Route path="dashboard" element={<OrganiserDashboardPage />} />
            <Route path="events" element={<OrganiserEventsPage />} />
            <Route path="events/new" element={<OrganiserEventFormPage />} />
            <Route path="events/:id/edit" element={<OrganiserEventFormPage />} />
            <Route path="orders" element={<OrganiserOrdersPage />} />
          </Route>
        </Route>

        <Route path="/orders" element={<OrderHistoryPage />} />
        <Route path="/orders" element={<MyOrdersPage />} />
        <Route path="/orders/:id" element={<OrderDetailsPage />} />
        <Route path="/my-tickets" element={<MyTicketsPage />} />
        <Route path="/verify-tickets" element={<VerifyTicketsPage />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
