
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Navbar from "../components/Navbar";
import { events } from "../data/events";

const categories = [
  "All",
  "Music / Listening",
  "Literature / Poetry",
  "Film / Culture"
];

export default function Events() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredEvents =
    selectedCategory === "All"
      ? events
      : events.filter(
          (event) => event.category === selectedCategory
        );

  return (
    <>
      <Navbar />

      <main className="events-page">
        <header className="events-page-header">
          <span className="eyebrow">SIDE B / THE PROGRAMME</span>
          <h1>Find your <em>next gathering.</em></h1>
          <p>
            Music, art, film, literature and conversations.
            Find something worth showing up for.
          </p>
        </header>

        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category ? "filter active" : "filter"
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="events-grid">
          {filteredEvents.map((event) => (
            <article className="event-card" key={event.id}>
              <Link
                to={`/events/${event.id}`}
                className="poster-link"
              >
                <div className={`event-poster ${event.theme}`}>
                  <span className="poster-edition">
                    {event.edition}
                  </span>
                  <span className="poster-category">
                    {event.category}
                  </span>
                  <h3>{event.posterTitle}</h3>
                  <span className="poster-bottom">
                    SIDE B / ADDIS ABABA
                  </span>
                </div>
              </Link>

              <div className="event-info">
                <div>
                  <span className="event-date">{event.date}</span>
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                </div>

                <Link
                  to={`/events/${event.id}`}
                  className="event-arrow"
                  aria-label={`View ${event.title}`}
                >
                  <ArrowUpRight size={20} />
                </Link>
              </div>

              <div className="event-meta">
                <span>{event.category}</span>
                <span>Price TBA</span>
              </div>
            </article>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <p className="empty-events">
            No events in this category yet. Check back soon.
          </p>
        )}
      </main>
    </>
  );
}
