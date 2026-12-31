
import { events } from "../data/events";
import { ArrowDown, ArrowUpRight, MoveRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import EventCard from "../components/EventCard";


export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <section className="hero">
          <div className="hero-topline">
            <span>AN INDEPENDENT CULTURAL PLATFORM</span>
            <span>EST. ADDIS ABABA / 2026</span>
          </div>

          <div className="hero-content">
            <span className="hero-label">NOT JUST ANOTHER EVENT.</span>

            <h1>
              THERE'S MORE
              <br />
              TO THE <em>STORY.</em>
            </h1>

            <div className="hero-bottom">
              <p>
                A meeting place for music, art, literature,
                film and the people who bring culture to life.
              </p>

              <Link to="/events" className="discover-link">
                DISCOVER WHAT'S ON
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          <div className="hero-stamp">
            <span>THE OTHER SIDE</span>
            <strong>B</strong>
            <span>OF CULTURE</span>
          </div>

          <a href="#upcoming" className="scroll-indicator">
            <ArrowDown size={16} />
            SCROLL TO EXPLORE
          </a>
        </section>

        <section className="intro-strip">
          <span>01 — OUR WORLD</span>
          <p>
            Culture isn't something you simply watch.
            It's something you experience together.
          </p>
          <span>ADDIS ABABA, ETHIOPIA</span>
        </section>

        <section className="events-section" id="upcoming">
          <div className="section-heading">
            <div>
              <span className="eyebrow">THE PROGRAMME / 2026—27</span>
              <h2>Coming <em>up.</em></h2>
            </div>

            <Link to="/events" className="all-events">
              ALL EVENTS <MoveRight size={18} />
            </Link>
          </div>

          <div className="events-grid">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>

        <section className="manifesto">
          <span className="eyebrow">A NOTE FROM SIDE B</span>
          <h2>
            FOR THE CURIOUS.
            <br />
            THE CREATIVE.
            <br />
            <em>THE OTHERWISE.</em>
          </h2>
          <p>
            We create spaces where different perspectives meet,
            stories are exchanged and new connections begin.
          </p>
          <Link to="/about">
            GET TO KNOW US <ArrowUpRight size={17} />
          </Link>
        </section>

        <section className="archive-preview">
          <div>
            <span className="eyebrow">KEEPING THE MEMORIES</span>
            <h2>Nothing really <em>ends.</em></h2>
            <p>
              Every gathering leaves something behind.
              Explore the moments, photographs and stories
              that make up the SIDE B archive.
            </p>
          </div>

          <Link to="/archive" className="archive-link">
            ENTER THE ARCHIVE <ArrowUpRight size={18} />
          </Link>
        </section>
      </main>

      <footer className="footer">
        <Link to="/" className="footer-logo">SIDE B.</Link>
        <span>THERE'S MORE TO THE STORY.</span>
        <span>ADDIS ABABA / ETHIOPIA</span>
        <span>© SIDE B 2026</span>
      </footer>
    </>
  );
}
