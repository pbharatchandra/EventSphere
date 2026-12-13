
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import EventsPage from "./pages/EventsPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import VIPEventsPage from "./pages/VIPEventsPage";
import EventDetailsPage from "./pages/EventDetailsPage";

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

        <Route
          path="/cart"
          element={<h1 className="container">Cart coming next</h1>}
        />
      </Routes>
    </>
  );
}

export default App;
