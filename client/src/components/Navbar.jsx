
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  UserRound
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const { user, signOut } = useAuth();

  async function handleSignOut() {
    await signOut();
    setAccountOpen(false);
  }

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        SIDE B<span>.</span>
      </Link>

      <button
         className="mobile-menu-btn"
         onClick={() => setMenuOpen((previous) => !previous)}
         aria-label={menuOpen ? "Close navigation" : "Open navigation"}
      >
  {menuOpen ? <X /> : <Menu />}
</button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link to="/events" onClick={() => setMenuOpen(false)}>
          Events
        </Link>

        <Link to="/archive" onClick={() => setMenuOpen(false)}>
          Archive
        </Link>

        <Link to="/about" onClick={() => setMenuOpen(false)}>
          About
        </Link>

        <div className="account-wrapper">
          <button
            className="account-btn"
            onClick={() => setAccountOpen(!accountOpen)}
          >
            <UserRound size={16} />
            Account
            <ChevronDown size={14} />
          </button>

          {accountOpen && (
            <div className="account-dropdown">
              {user ? (
                <>
                  <p className="account-email">
                    {user.email}
                  </p>

                  <Link
                    to="/my-tickets"
                    onClick={() => {
                      setAccountOpen(false);
                      setMenuOpen(false);
                    }}
                  >
                    My Tickets
                  </Link>

                  <button onClick={handleSignOut}>
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setAccountOpen(false)}
                  >
                    Login <ArrowUpRight size={14} />
                  </Link>

                  <Link
                    to="/register"
                    onClick={() => setAccountOpen(false)}
                  >
                    Create an account <ArrowUpRight size={14} />
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
