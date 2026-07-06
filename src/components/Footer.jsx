import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-grid">
          <div className="footer-newsletter">
            <h3>Stay in the loop</h3>
            <p>
              New episodes, deep reads, and community drops — straight to your inbox.
            </p>
            <form
              className="subscribe-form"
              action="#"
              method="post"
              onSubmit={(e) => e.preventDefault()}
            >
              <label htmlFor="footer-email" className="visually-hidden">
                Email
              </label>
              <input
                id="footer-email"
                type="email"
                name="email"
                placeholder="Your email"
                required
                autoComplete="email"
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>
          <nav className="footer-col" aria-label="Episódios">
            <h4>Episodes</h4>
            <ul>
              <li>
                <Link to="/episodios">Latest</Link>
              </li>
              <li>
                <Link to="/arquivo">Archive</Link>
              </li>
              <li>
                <Link to="/sobre">About</Link>
              </li>
            </ul>
          </nav>
          <nav className="footer-col" aria-label="Acerca">
            <h4>About</h4>
            <ul>
              <li>
                <Link to="/sobre">Hosts</Link>
              </li>
              <li>
                <Link to="/contacto">Contact</Link>
              </li>
              <li>
                <Link to="/comunidade">Community</Link>
              </li>
            </ul>
          </nav>
          <nav className="footer-col" aria-label="Social">
            <h4>Social</h4>
            <ul>
              <li>
                <a href="#" rel="noopener noreferrer">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" rel="noopener noreferrer">
                  YouTube
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <div className="footer-bar">
        <Link to="/" className="logo">
          ACQUIRED
        </Link>
        <div className="footer-credit">
          <span>Projeto Acquired · By David - Alexandre</span>
        </div>
      </div>
    </footer>
  );
}
