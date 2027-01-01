# SIDE B

### There's More to the Story.

SIDE B is an independent youth-culture and events platform built to bring people together through music, art, poetry, film, conversations, and creative experiences.

More than an event website, SIDE B is a space for discovering culture, sharing stories, meeting people, and experiencing something different.

**Beyond what is seen.**

---

## About the Project

SIDE B is designed for young people who appreciate creativity, alternative culture, and meaningful social experiences.

The platform aims to make it easy to:

- Discover upcoming events and creative experiences.
- Explore event details, schedules, and venues.
- Create an account and manage a personal profile.
- Reserve a place at events or purchase tickets.
- Access personal bookings and tickets.
- Explore past events through the archive.

The platform is being developed with a responsive design and a distinctive vintage-inspired paper aesthetic.

## Features

- Responsive website design.
- Event discovery and event detail pages.
- User registration and authentication.
- Supabase integration.
- Event archive.
- Account navigation.
- Planned booking and ticket-management functionality.
- Planned administrative dashboard.

*SIDE B is an ongoing development project. Some features are still being implemented.*

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend interface |
| Vite | Development and build tooling |
| CSS | Styling and responsive layouts |
| React Router | Client-side navigation |
| Node.js | Backend runtime |
| Express | Backend API |
| Supabase | Authentication and database services |
| Lucide React | Icons |
| Git & GitHub | Version control |

## Project Structure

```text
SIDE-B/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── data/
│       ├── pages/
│       ├── services/
│       └── styles/
│
├── server/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── server.js
├── .gitignore
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/nahomdese2012-del/SIDE-B.git
```

### 2. Navigate into the project

```bash
cd SIDE-B
```

### 3. Install frontend dependencies

```bash
cd client
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `client` directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
```

Replace the placeholders with your own Supabase project credentials.

Never commit your `.env` file or expose secret keys.

### 5. Start the frontend

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### 6. Start the backend

Open another terminal:

```bash
cd SIDE-B/server
npm install
node server.js
```

The backend runs separately from the frontend.

## Environment & Security

- Environment variables are excluded from Git using `.gitignore`.
- Developers should configure their own Supabase project credentials.
- Never expose Supabase secret or service-role keys in frontend code.
- Database access should be protected using Supabase Row Level Security (RLS).

## Design Direction

SIDE B's visual identity takes inspiration from:

- Vintage editorial design.
- Archival photography.
- Independent music culture.
- Paper textures and handwritten notes.
- Film photography and cassette aesthetics.

The design uses muted paper tones, earthy colours, literary typography, and minimal layouts.

## Roadmap

- [x] Establish SIDE B brand identity.
- [x] Build initial responsive frontend.
- [x] Create event discovery pages.
- [x] Integrate Supabase authentication.
- [x] Connect the project to GitHub.
- [ ] Complete user account experience.
- [ ] Implement event booking and ticket reservations.
- [ ] Integrate payment processing.
- [ ] Build the administrative dashboard.
- [ ] Implement QR-based ticket check-in.
- [ ] Expand the event archive.

## Contributing

Contributions, ideas, and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Commit your changes.
5. Open a pull request describing your contribution.

## Project Status

SIDE B is actively under development.

This project is being built as an independent creative platform, with the goal of connecting youth culture, community, and artistic expression.

---

**SIDE B — THERE'S MORE TO THE STORY.**