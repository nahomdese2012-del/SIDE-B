import Navbar from "../components/Navbar";
import { events } from "../data/events";
import EventCard from "../components/EventCard";

function Archive() {
  return (
    <>
      <Navbar />

      <main className="archive-page">
        <header className="archive-page-header">
          <p className="eyebrow">THE SIDE B COLLECTION</p>
          <h1>The Archive.</h1>
          <p>
            A growing collection of gatherings, ideas and moments
            from the SIDE B universe.
          </p>
        </header>

        <section className="archive-events">
          <div className="archive-section-heading">
            <span>THE COLLECTION</span>
            <span>{String(events.length).padStart(2, "0")} ENTRIES</span>
          </div>

          <div className="event-grid">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>

        <p className="archive-note">
          MORE STORIES WILL BE ADDED AS THEY HAPPEN.
        </p>
      </main>
    </>
  );
}

export default Archive;