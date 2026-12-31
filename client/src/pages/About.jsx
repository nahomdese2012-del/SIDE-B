import Navbar from "../components/Navbar";

function About() {
  return (
    <>
      <Navbar />

      <main className="about-page">
        <header className="about-header">
          <p className="eyebrow">THE STORY BEHIND SIDE B</p>
          <h1>THERE'S MORE<br />TO THE STORY.</h1>
          <p className="about-intro">
            SIDE B is an independent cultural platform creating spaces
            for music, art, film, literature and conversations.
          </p>
        </header>

        <section className="about-section">
          <span>01 — OUR IDEA</span>
          <h2>Not everything belongs on the A-side.</h2>
          <p>
            We believe there is something special about the things
            people discover beyond the mainstream. The overlooked
            songs, independent artists, unexpected conversations
            and stories that deserve to be heard.
          </p>
        </section>

        <section className="about-section">
          <span>02 — WHAT WE DO</span>
          <h2>We bring people and culture together.</h2>
          <p>
            Through listening sessions, film screenings, creative
            gatherings, poetry, workshops and other experiences,
            SIDE B creates opportunities for people to connect
            through shared interests.
          </p>
        </section>

        <section className="about-section about-last">
          <span>03 — THE COMMUNITY</span>
          <h2>Come curious. Leave with a story.</h2>
          <p>
            Whether you come alone or with friends, there is room
            for you here. SIDE B is about discovering something
            new and meeting people along the way.
          </p>
        </section>
      </main>
    </>
  );
}

export default About;