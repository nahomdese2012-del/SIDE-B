
import { useParams, Link } from "react-router-dom";
import { events } from "../data/events";
import Navbar from "../components/Navbar";
import { ArrowLeft } from "lucide-react";

export default function EventDetails() {
  const { id } = useParams();

  const event = events.find((item) => item.id === id);

  if (!event) {
    return (
      <>
        <Navbar />
        <main className="event-not-found">
          <h1>We couldn't find this event.</h1>
          <Link to="/events">Back to events</Link>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="event-details-page">
        <Link to="/events" className="back-link">
          <ArrowLeft size={16} /> BACK TO EVENTS
        </Link>

        <div className="event-details-layout">
          <div>
            <div className={`details-poster event-poster ${event.theme}`}>
              <span className="poster-edition">{event.edition}</span>
              <span className="poster-category">{event.category}</span>
              <h2>{event.posterTitle}</h2>
              <span className="poster-bottom">
                SIDE B / ADDIS ABABA
              </span>
            </div>

            <p className="details-caption">
              SIDE B — INDEPENDENT CULTURE / ADDIS ABABA
            </p>
          </div>

          <section className="event-description">
            <span className="eyebrow">{event.edition} / {event.category}</span>

            <h1>{event.title}</h1>

            <p className="details-description">
              {event.description}
            </p>

            <div className="event-facts">
              <div>
                <CalendarDays size={19} />
                <div>
                  <strong>DATE & TIME</strong>
                  <span>{event.date} · {event.time}</span>
                </div>
              </div>

              <div>
                <MapPin size={19} />
                <div>
                  <strong>LOCATION</strong>
                  <span>{event.location}</span>
                </div>
              </div>
            </div>

            <div className="schedule">
              <h2>The evening</h2>

              {event.schedule.map((item, index) => (
                <div className="schedule-item" key={index}>
                  <span>0{index + 1}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>

            <div className="booking-panel">
              <div>
                <span className="eyebrow">YOUR PLACE AT SIDE B</span>
                <h2>Be part of the story.</h2>
                <p>
                  Ticket pricing and booking availability
                  will be announced soon.
                </p>
              </div>

              <button className="booking-button" disabled>
                BOOKING COMING SOON
                <ArrowUpRight size={17} />
              </button>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
