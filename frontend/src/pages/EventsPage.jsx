
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import "./EventsPage.css";

const categories = [
    "ALL",
    "MUSIC",
    "TECHNOLOGY",
    "BUSINESS",
    "SPORTS",
    "ARTS",
    "FOOD",
    "OTHER",
];

function formatCurrency(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(Number(value || 0));
}

function formatEventDate(value) {
    if (!value) return "Date to be announced";

    return new Date(value).toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

const heroSlides = [
    {
        image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1600&q=85",
        title: "Live music",
        caption: "Feel every moment.",
    },
    {
        image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1600&q=85",
        title: "Unforgettable nights",
        caption: "Make memories together.",
    },
    {
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=85",
        title: "Big experiences",
        caption: "Be part of something special.",
    },
];

function EventsPage() {
    const [events, setEvents] = useState([]);
    const [searchInput, setSearchInput] = useState("");
    const [category, setCategory] = useState("ALL");
    const [ordering, setOrdering] = useState("event_date");
    const [filters, setFilters] = useState({
        search: "",
        category: "ALL",
        ordering: "event_date",
    });

    const [page, setPage] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [activeHeroSlide, setActiveHeroSlide] = useState(0);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
        }, 5000);

        return () => window.clearInterval(timer);
    }, []);

    const showPreviousHeroSlide = () => {
        setActiveHeroSlide((current) =>
            (current - 1 + heroSlides.length) % heroSlides.length
        );
    };

    const showNextHeroSlide = () => {
        setActiveHeroSlide((current) =>
            (current + 1) % heroSlides.length
        );
    };

    useEffect(() => {
        let cancelled = false;

        async function fetchEvents() {
            setLoading(true);
            setError("");

            try {
                const params = {
                    page,
                    ordering: filters.ordering,
                };

                if (filters.search.trim()) {
                    params.search = filters.search.trim();
                }

                if (filters.category !== "ALL") {
                    params.category = filters.category;
                }

                const response = await api.get("/events/", { params });

                if (!cancelled) {
                    setEvents(response.data.results || []);
                    setTotalCount(response.data.count || 0);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(
                        err.response?.data?.detail ||
                        "We couldn't load events. Please try again."
                    );
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        fetchEvents();

        return () => {
            cancelled = true;
        };
    }, [page, filters]);

    const applyFilters = (event) => {
        event.preventDefault();

        setPage(1);
        setFilters({
            search: searchInput,
            category,
            ordering,
        });
    };

    const clearFilters = () => {
        setSearchInput("");
        setCategory("ALL");
        setOrdering("event_date");
        setPage(1);
        setFilters({
            search: "",
            category: "ALL",
            ordering: "event_date",
        });
    };

    const totalPages = Math.ceil(totalCount / 5);

    return (
        <main className="events-page">
            <section className="events-hero">
                <div className="hero-glow hero-glow-one" />
                <div className="hero-glow hero-glow-two" />

                <div className="hero-content">
                    <span className="hero-eyebrow">
                        <span className="eyebrow-line" />
                        EXPERIENCES WORTH REMEMBERING
                    </span>

                    <h1>
                        Life happens
                        <br />
                        <span>in the moments.</span>
                    </h1>

                    <p>
                        Discover extraordinary events, meet inspiring people
                        and make memories that stay with you.
                    </p>

                    <a href="#discover-events" className="hero-button">
                        Discover experiences <span>↗</span>
                    </a>

                    <div className="hero-footnote">
                        <span className="hero-footnote-dot" />
                        Find your next unforgettable experience
                    </div>
                </div>

                {/* <div className="hero-decoration" aria-hidden="true">
                    <div className="hero-orbit orbit-one" />
                    <div className="hero-orbit orbit-two" />
                    <div className="hero-glass-card">
                        <span className="hero-card-star">✦</span>
                        <span className="hero-card-caption">THE ART OF EXPERIENCES</span>
                        <strong>Make it<br />memorable.</strong>
                        <span className="hero-card-bottom">EVENTSPHERE · EST. 2026</span>
                    </div>
                </div> */}

                <div className="hero-slideshow" aria-label="Featured event experiences">
                    {heroSlides.map((slide, index) => (
                        <div
                            className={`hero-slide ${index === activeHeroSlide ? "active" : ""}`}
                            key={slide.image}
                            aria-hidden={index !== activeHeroSlide}
                        >
                            <img
                                src={slide.image}
                                alt={slide.title}
                                loading={index === 0 ? "eager" : "lazy"}
                            />

                            <div className="hero-slide-overlay">
                                <span>FEATURED EXPERIENCE</span>
                                <h2>{slide.title}</h2>
                                <p>{slide.caption}</p>
                            </div>
                        </div>
                    ))}

                    <button
                        className="hero-slide-arrow hero-slide-previous"
                        type="button"
                        onClick={showPreviousHeroSlide}
                        aria-label="Previous featured image"
                    >
                        ‹
                    </button>

                    <button
                        className="hero-slide-arrow hero-slide-next"
                        type="button"
                        onClick={showNextHeroSlide}
                        aria-label="Next featured image"
                    >
                        ›
                    </button>

                    <div className="hero-slide-indicators">
                        {heroSlides.map((slide, index) => (
                            <button
                                key={slide.image}
                                type="button"
                                className={index === activeHeroSlide ? "active" : ""}
                                onClick={() => setActiveHeroSlide(index)}
                                aria-label={`Show featured image ${index + 1}`}
                                aria-current={index === activeHeroSlide ? "true" : undefined}
                            />
                        ))}
                    </div>
                </div>

            </section>

            <section className="discovery-section" id="discover-events">
                <div className="discovery-heading">
                    <div>
                        <span className="section-eyebrow">CURATED FOR YOU</span>
                        <h2>Explore <span>experiences.</span></h2>
                        <p>Find the events that make your calendar worth looking forward to.</p>
                    </div>

                    <span className="event-count">
                        {totalCount} {totalCount === 1 ? "experience" : "experiences"}
                    </span>
                </div>

                <form className="event-filter-panel glass-surface" onSubmit={applyFilters}>
                    <div className="event-search-field">
                        <span className="search-symbol">⌕</span>
                        <input
                            type="search"
                            placeholder="Search events, venues or experiences..."
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            aria-label="Search events"
                        />
                    </div>

                    <div className="filter-controls">
                        <label className="filter-select-wrap">
                            <span>Category</span>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            >
                                {categories.map((item) => (
                                    <option key={item} value={item}>
                                        {item === "ALL" ? "All categories" : item}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="filter-select-wrap">
                            <span>Sort by</span>
                            <select
                                value={ordering}
                                onChange={(e) => setOrdering(e.target.value)}
                            >
                                <option value="event_date">Upcoming first</option>
                                <option value="ticket_price">Price: low to high</option>
                                <option value="-ticket_price">Price: high to low</option>
                                <option value="-average_rating">Top rated</option>
                            </select>
                        </label>

                        <button className="filter-submit" type="submit">
                            Search events <span>→</span>
                        </button>
                    </div>

                    {(filters.search || filters.category !== "ALL" ||
                        filters.ordering !== "event_date") && (
                            <button
                                className="clear-filters"
                                type="button"
                                onClick={clearFilters}
                            >
                                Clear filters ×
                            </button>
                        )}
                </form>

                <div className="event-results-heading">
                    <h3>{filters.category === "ALL" ? "Discover all events" : `${filters.category} events`}</h3>
                    <span>Thoughtfully selected experiences</span>
                </div>

                {loading && (
                    <div className="events-state">
                        <span className="events-spinner" />
                        <p>Finding something extraordinary...</p>
                    </div>
                )}

                {!loading && error && (
                    <div className="events-state events-error">
                        <h3>Something went wrong</h3>
                        <p>{error}</p>
                        <button onClick={() => setFilters({ ...filters })}>
                            Try again
                        </button>
                    </div>
                )}

                {!loading && !error && events.length === 0 && (
                    <div className="events-empty glass-surface">
                        <span>✦</span>
                        <h3>No events found</h3>
                        <p>Try a different search or explore another category.</p>
                        <button onClick={clearFilters}>Show all events</button>
                    </div>
                )}

                {!loading && !error && events.length > 0 && (
                    <div className="event-grid">
                        {events.map((event) => (
                            <article className="event-card" key={event.id}>
                                <Link
                                    to={`/events/${event.id}`}
                                    className="event-card-image-link"
                                    aria-label={`View ${event.title}`}
                                >
                                    <div className="event-image-wrap">
                                        {event.image ? (
                                            <img
                                                src={event.image}
                                                alt={event.title}
                                                className="event-image"
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div className={`event-image-placeholder category-${event.category?.toLowerCase()}`}>
                                                <span>✦</span>
                                                <small>EVENTSPHERE</small>
                                            </div>
                                        )}

                                        <span className="event-category-badge">
                                            {event.category}
                                        </span>
                                    </div>
                                </Link>

                                <div className="event-content">
                                    <div className="event-date-line">
                                        <span>◷</span>
                                        {formatEventDate(event.event_date)}
                                    </div>

                                    <h3>{event.title}</h3>

                                    <p className="event-venue">
                                        <span>⌖</span> {event.venue}
                                    </p>

                                    <div className="event-card-footer">
                                        <div className="event-price">
                                            <span>Starting from</span>
                                            <strong>{formatCurrency(event.ticket_price)}</strong>
                                        </div>

                                        <Link
                                            to={`/events/${event.id}`}
                                            className="event-details-link"
                                        >
                                            Explore <span>↗</span>
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {!loading && !error && totalPages > 1 && (
                    <div className="event-pagination">
                        <button
                            disabled={page === 1}
                            onClick={() => {
                                setPage((current) => current - 1);
                                document.getElementById("discover-events")?.scrollIntoView({
                                    behavior: "smooth",
                                });
                            }}
                        >
                            ← Previous
                        </button>

                        <span>Page {page} of {totalPages}</span>

                        <button
                            disabled={page >= totalPages}
                            onClick={() => {
                                setPage((current) => current + 1);
                                document.getElementById("discover-events")?.scrollIntoView({
                                    behavior: "smooth",
                                });
                            }}
                        >
                            Next →
                        </button>
                    </div>
                )}
            </section>
        </main>
    );
}

export default EventsPage;
