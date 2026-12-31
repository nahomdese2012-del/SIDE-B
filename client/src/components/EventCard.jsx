
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function EventCard({ event }) {
  return (
    <article className="event-card">
      <Link to={`/events/${event.id}`} className="poster-link">
        <div className={`event-poster ${event.theme}`}>
          <span className="poster-edition">{event.edition}</span>
          <span className="poster-category">{event.category}</span>
          <h3>{event.posterTitle}</h3>
          <span className="poster-bottom">SIDE B / ADDIS ABABA</span>
        </div>
      </Link>

      <div className="event-info">
        <div>
          <span className="event-date">{event.date}</span>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
        </div>

        <Link to={`/events/${event.id}`} className="event-arrow" aria-label={`View ${event.title}`}>
          <ArrowUpRight size={20} />
        </Link>
      </div>

      <div className="event-meta">
        <span>{event.category}</span>
        <span>{event.price}</span>
      </div>
    </article>
  );
}
